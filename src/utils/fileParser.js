import * as pdfjsLib from 'pdfjs-dist';
import mammoth from 'mammoth';

// Configure PDF.js worker
// Point to the local worker file copied to public/ folder
pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';


export const parseFile = async (file) => {
    const fileType = file.type;

    if (fileType === 'application/pdf') {
        return await parsePdf(file);
    } else if (fileType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
        return await parseDocx(file);
    } else if (fileType === 'text/plain') {
        return await parseText(file);
    } else {
        throw new Error('Unsupported file type. Please upload PDF, DOCX, or TXT.');
    }
};

const parseText = (file) => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (event) => resolve(event.target.result);
        reader.onerror = (error) => reject(error);
        reader.readAsText(file);
    });
};

const parsePdf = async (file) => {
    try {
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
        let fullText = '';

        for (let i = 1; i <= pdf.numPages; i++) {
            const page = await pdf.getPage(i);
            const textContent = await page.getTextContent();
            const pageText = textContent.items.map((item) => item.str).join(' ');
            fullText += pageText + ' ';
        }

        return fullText.trim();
    } catch (error) {
        console.error("PDF Parsing Error:", error);
        throw new Error("Failed to parse PDF. Is it password protected?");
    }
};

const parseDocx = async (file) => {
    try {
        const arrayBuffer = await file.arrayBuffer();
        const result = await mammoth.extractRawText({ arrayBuffer });
        return result.value.trim();
    } catch (error) {
        console.error("DOCX Parsing Error:", error);
        throw new Error("Failed to parse DOCX file.");
    }
};
