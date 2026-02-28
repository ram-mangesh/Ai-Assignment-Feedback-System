package com.chat.controller;

import java.nio.file.*;
import java.time.LocalDateTime;
import java.util.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.chat.ai.AiEvaluationService;
import com.chat.dto.AssignmentSubmission;
import com.chat.entity.Assignment;
import com.chat.entity.User;
import com.chat.repo.*;
import com.chat.service.TextExtractionService;
@RestController
@RequestMapping("/api/user/assignment")
public class UserAssignmentSubmissionController {

    private final AssignmentRepo assignmentRepo;
    private final AssignmentSubmissionRepo submissionRepo;
    private final Userrepo userRepo;
    private final TextExtractionService textService;
    private final AiEvaluationService aiService;

    public UserAssignmentSubmissionController(
            AssignmentRepo assignmentRepo,
            AssignmentSubmissionRepo submissionRepo,
            Userrepo userRepo,
            TextExtractionService textService,
            AiEvaluationService aiService
    ) {
        this.assignmentRepo = assignmentRepo;
        this.submissionRepo = submissionRepo;
        this.userRepo = userRepo;
        this.textService = textService;
        this.aiService = aiService;
    }

    @PostMapping(value = "/upload", consumes = "multipart/form-data")
    public Map<String, Object> upload(
            @RequestParam Long assignmentId,
            @RequestParam Long studentId,
            @RequestPart MultipartFile file
    ) throws Exception {

        System.out.println("🔥 [STEP 0] UPLOAD HIT");

        Assignment assignment = assignmentRepo.findById(assignmentId)
                .orElseThrow(() -> new RuntimeException("Assignment not found"));

        User student = userRepo.findById(studentId)
                .orElseThrow(() -> new RuntimeException("Student not found"));

        // 🟢 STEP 1 — Extract student text
        String studentText = textService.extractText(file);
        System.out.println("🟢 [STEP 1 DONE] Student Text Extracted");

        // 🟢 STEP 2 — Prepare question + answer text
     // 🟢 STEP 2 — Prepare ONLY QUESTIONS (NO ANSWERS)
        StringBuilder questionBuilder = new StringBuilder();

        assignment.getAssignmentQuestions().forEach(q -> {
            questionBuilder.append("QUESTION: ")
                           .append(q.getQuestion())
                           .append("\n\n");
        });

        String questionsText = questionBuilder.toString();

        System.out.println("🟢 [STEP 2 DONE] Questions Prepared");

        // 🟢 STEP 3 — AI CHECK
        String aiResult = aiService.evaluate(questionsText, studentText);
        System.out.println("🤖 AI RESULT: " + aiResult);

        if (!aiResult.equals("CORRECT")) {
            System.out.println("❌ AI FAILED — NOT SAVING SUBMISSION");
            return Map.of(
                    "status", "	",
                    "message", "AI evaluation failed"
            );
        }

        // 🟢 STEP 4 — Save File
        String fileName = UUID.randomUUID() + "_" + file.getOriginalFilename();
        Path path = Paths.get("uploads/submissions/" + fileName);
        Files.createDirectories(path.getParent());
        Files.write(path, file.getBytes());

        // 🟢 STEP 5 — Save Submission
        AssignmentSubmission submission = new AssignmentSubmission();
        submission.setAssignment(assignment);
        submission.setStudent(student);
        submission.setFileUrl("/uploads/submissions/" + fileName);
        submission.setSubmittedAt(LocalDateTime.now());
        submission.setStatus("COMPLETED");

        submissionRepo.save(submission);

        System.out.println("✅ SUBMISSION SAVED");

        return Map.of(
                "status", "CORRECT",
                "message", "Assignment submitted successfully"
        );
    }
}