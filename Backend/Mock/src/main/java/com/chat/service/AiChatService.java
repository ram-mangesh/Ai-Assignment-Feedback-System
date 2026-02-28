package com.chat.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;

import com.chat.entity.Standard;
import com.chat.entity.Subject;
import com.chat.repo.StandardRepo;
import com.chat.repo.SubjectRepository;

@Service
public class AiChatService {

    private final ChatClient chatClient;
    private final SubjectRepository subjectRepo;
    private final StandardRepo standardRepo;

    public AiChatService(
            ChatClient.Builder builder,
            SubjectRepository subjectRepo,
            StandardRepo standardRepo
    ) {
        this.chatClient = builder.build();
        this.subjectRepo = subjectRepo;
        this.standardRepo = standardRepo;
    }

    public String chat(String userPrompt) {

        // 1️⃣ Extract STD name from user prompt
        String standardName = extractStandardName(userPrompt);

        if (standardName.isEmpty()) {
            return "Please mention a valid standard (STD 8, STD 9, STD 10).";
        }

        // 2️⃣ Fetch Standard
        Standard standard = standardRepo.findAll()
                .stream()
                .filter(s -> s.getName().equalsIgnoreCase(standardName))
                .findFirst()
                .orElse(null);

        if (standard == null) {
            return "I couldn’t find this standard in our system.";
        }

        // 3️⃣ Fetch subjects by STD
        List<Subject> subjects =
                subjectRepo.findByStandardId(standard.getId());

        if (subjects.isEmpty()) {
            return "No subjects found for " + standardName;
        }

        // 4️⃣ Build subject list
        String subjectList = subjects.stream()
                .map(Subject::getName)
                .collect(Collectors.joining(", "));

        // 5️⃣ AI Prompt
        String prompt = """
SYSTEM:
You are a STUDY MENTOR for school students.

RULES:
- Answer point-wise (each point on new line)
- Use ONLY the subjects provided
- Give a clear daily + weekly study plan
- Suggest 20–30 questions per subject daily
- Suggest weekly tests
- NO markdown
- NO code

AVAILABLE SUBJECTS:
%s

USER:
%s
""".formatted(subjectList, userPrompt);

        try {
            String aiText = chatClient
                    .prompt(prompt)
                    .call()
                    .content();

            // Append STANDARD_ID for frontend routing
            return aiText + "\n\nSTANDARD_ID:" + standard.getId();

        } catch (Exception e) {
            return "AI is temporarily unavailable. Please try again later.";
        }
    }

    // SIMPLE STD DETECTOR
    private String extractStandardName(String prompt) {
        String p = prompt.toLowerCase();

        if (p.contains("std 8") || p.contains("8th")) return "STD 8";
        if (p.contains("std 9") || p.contains("9th")) return "STD 9";
        if (p.contains("std 10") || p.contains("10th")) return "STD 10";

        return "";
    }
}