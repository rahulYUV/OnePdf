import express from 'express';
import { startTask, upload, uploadFile, processTask } from '../controllers/taskController';

const router = express.Router();

router.post('/start', startTask);
router.post('/:taskId/upload', upload.single('file'), uploadFile);
router.post('/:taskId/process', processTask);

export default router;
