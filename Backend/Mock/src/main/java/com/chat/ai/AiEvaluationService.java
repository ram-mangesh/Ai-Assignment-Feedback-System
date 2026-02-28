package com.chat.ai;

import org.springframework.stereotype.Service;

@Service
public class AiEvaluationService {

    public String evaluate(String questionAnswerText, String studentText) {

        System.out.println("🟢 [STEP 3] Sending data to Ollama AI");

        // 🔥 TEMP DUMMY RESPONSE (replace with Ollama API call)
        if (studentText.contains("correct")) {
            return "CORRECT";
        }

        return "INCORRECT";
    }
}