import { PDFDocument, rgb } from 'pdf-lib';
import fs from 'fs';

async function createPdf(filename: string, text: string) {
    const pdfDoc = await PDFDocument.create();
    const page = pdfDoc.addPage();
    const { width, height } = page.getSize();
    page.drawText(text, {
        x: 50,
        y: height - 200,
        size: 50,
        color: rgb(0, 0.53, 0.71),
    });

    const pdfBytes = await pdfDoc.save();
    fs.writeFileSync(filename, pdfBytes);
    console.log(`Created ${filename}`);
}

createPdf('test1.pdf', 'Hello from PDF 1');
createPdf('test2.pdf', 'Hello from PDF 2');
