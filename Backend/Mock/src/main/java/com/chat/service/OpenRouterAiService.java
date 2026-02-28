package com.chat.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.chat.dto.AiResult;
import com.chat.entity.AssignmentQuestion;
import com.fasterxml.jackson.databind.ObjectMapper;

@Service
public class OpenRouterAiService {

    private final ObjectMapper mapper = new ObjectMapper();

    public AiResult evaluate(
            List<AssignmentQuestion> questions,
            String studentText
    ) {

        System.out.println("🧠 Preparing AI prompt");

        String prompt = buildPrompt(questions, studentText);

        System.out.println("📤 AI PROMPT:");
        System.out.println(prompt);

        String aiJsonResponse = """
        {
          "overallStatus": "INCORRECT",
          "score": 65,
          "questionWise": [
            {
              "question": "Define Newton’s First Law",
              "status": "WRONG",
              "missingPoints": ["Definition of inertia"]
            }
          ],
          "feedback": "Some concepts are incomplete.",
          "recommendation": "Revise Newton's Laws"
        }
        """;

        try {
            System.out.println("📥 Parsing AI response");
            return mapper.readValue(aiJsonResponse, AiResult.class);

        } catch (Exception e) {
            System.out.println("❌ AI parsing failed");
            throw new RuntimeException(e);
        }
    }

    private String buildPrompt(
            List<AssignmentQuestion> questions,
            String studentText
    ) {
        return """
        You are an AI teacher.
        Questions: %s
        Student Answer: %s
        Return strict JSON only.
        """.formatted(questions, studentText);
    }
}