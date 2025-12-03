import { PDFDocument } from 'pdf-lib';
import fs from 'fs';
import path from 'path';

export class PdfService {
    static async mergePdfs(filePaths: string[], outputPath: string): Promise<void> {
        const mergedPdf = await PDFDocument.create();

        for (const filePath of filePaths) {
            const fileBuffer = fs.readFileSync(filePath);
            const pdf = await PDFDocument.load(fileBuffer);
            const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
            copiedPages.forEach((page) => mergedPdf.addPage(page));
        }

        const mergedPdfBytes = await mergedPdf.save();
        fs.writeFileSync(outputPath, mergedPdfBytes);
    }

    // Placeholder for other tools
    static async splitPdf() {
        // Implementation for split
    }
}
