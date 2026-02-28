package com.chat.service;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

@Service
public class OcrService {

    public String extractText(MultipartFile file) {
        System.out.println("[OCR] OCR SERVICE CALLED");
        try {
            String text = new String(file.getBytes());
            System.out.println("[OCR] Extracted text length = " + text.length());
            System.out.println("[OCR] Text Preview:\n" + text);
            return text;
        } catch (Exception e) {
            System.out.println("[OCR] ERROR");
            throw new RuntimeException(e);
        }
    }
}