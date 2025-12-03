import { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import path from 'path';
import fs from 'fs';

const UPLOADS_DIR = path.join(__dirname, '../../uploads');

export const startTask = (req: Request, res: Response) => {
    const { tool } = req.body;

    if (!tool) {
        res.status(400).json({ error: 'Tool type is required' });
        return;
    }

    const taskId = uuidv4();
    const taskDir = path.join(UPLOADS_DIR, taskId);

    // Create a directory for this specific task
    if (!fs.existsSync(taskDir)) {
        fs.mkdirSync(taskDir, { recursive: true });
    }

    res.json({ taskId, tool });
};

import multer from 'multer';

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const { taskId } = req.params;
        const taskDir = path.join(UPLOADS_DIR, taskId);
        if (!fs.existsSync(taskDir)) {
            fs.mkdirSync(taskDir, { recursive: true });
        }
        cb(null, taskDir);
    },
    filename: (req, file, cb) => {
        // Keep original filename but ensure safety could be improved in production
        cb(null, file.originalname);
    }
});

export const upload = multer({ storage });

export const uploadFile = (req: Request, res: Response) => {
    if (!req.file) {
        res.status(400).json({ error: 'No file uploaded' });
        return;
    }
    res.json({ filename: req.file.originalname });
};

import { PdfService } from '../services/pdfService';
const PROCESSED_DIR = path.join(__dirname, '../../processed');

export const processTask = async (req: Request, res: Response) => {
    const { taskId } = req.params;
    const { tool } = req.body;

    const taskDir = path.join(UPLOADS_DIR, taskId);

    if (!fs.existsSync(taskDir)) {
        res.status(404).json({ error: 'Task not found' });
        return;
    }

    try {
        const files = fs.readdirSync(taskDir).map(file => path.join(taskDir, file));

        if (files.length === 0) {
            res.status(400).json({ error: 'No files to process' });
            return;
        }

        const downloadId = uuidv4();
        const outputFilename = `${downloadId}.pdf`;
        const outputPath = path.join(PROCESSED_DIR, outputFilename);

        if (!fs.existsSync(PROCESSED_DIR)) {
            fs.mkdirSync(PROCESSED_DIR, { recursive: true });
        }

        if (tool === 'merge') {
            await PdfService.mergePdfs(files, outputPath);
        } else {
            res.status(400).json({ error: 'Tool not supported yet' });
            return;
        }

        // Cleanup upload directory
        fs.rmSync(taskDir, { recursive: true, force: true });

        res.json({ downloadId, status: 'Success' });
    } catch (error) {
        console.error('Processing error:', error);
        res.status(500).json({ error: 'Processing failed' });
    }
};

