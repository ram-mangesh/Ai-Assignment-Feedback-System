package com.chat.service;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

@Service
public class TextExtractionService {

    public String extractText(MultipartFile file) throws Exception {

        System.out.println("🟢 [STEP 1] Extracting text from file: " + file.getOriginalFilename());

        String fileName = file.getOriginalFilename().toLowerCase();

        if (fileName.endsWith(".txt")) {
            return new String(file.getBytes());
        }

        if (fileName.endsWith(".pdf")) {
            // For now dummy (you can add PDFBox later)
            return "PDF_TEXT_EXTRACTED";
        }

        if (fileName.endsWith(".png") || fileName.endsWith(".jpg")) {
            // OCR later (Tesseract)
            return "IMAGE_TEXT_EXTRACTED";
        }

        throw new RuntimeException("Unsupported file type");
    }
}