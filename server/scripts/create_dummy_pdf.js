"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const pdf_lib_1 = require("pdf-lib");
const fs_1 = __importDefault(require("fs"));
function createPdf(filename, text) {
    return __awaiter(this, void 0, void 0, function* () {
        const pdfDoc = yield pdf_lib_1.PDFDocument.create();
        const page = pdfDoc.addPage();
        const { width, height } = page.getSize();
        page.drawText(text, {
            x: 50,
            y: height - 200,
            size: 50,
            color: (0, pdf_lib_1.rgb)(0, 0.53, 0.71),
        });
        const pdfBytes = yield pdfDoc.save();
        fs_1.default.writeFileSync(filename, pdfBytes);
        console.log(`Created ${filename}`);
    });
}
createPdf('test1.pdf', 'Hello from PDF 1');
createPdf('test2.pdf', 'Hello from PDF 2');
