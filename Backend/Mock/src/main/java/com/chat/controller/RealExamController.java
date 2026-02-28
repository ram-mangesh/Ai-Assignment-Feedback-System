package com.chat.controller;

import java.time.LocalDateTime;
import java.util.*;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.chat.dto.QuestionResponse;
import com.chat.entity.*;
import com.chat.repo.*;
import com.chat.security.JwtUtil;

@RestController
@RequestMapping("/api/real-exam")
public class RealExamController {

    private final RealExamSessionRepository sessionRepo;
    private final QuestionRepository questionRepo;
    private final Userrepo userRepo;
    private final JwtUtil jwtUtil;

    public RealExamController(
            RealExamSessionRepository sessionRepo,
            QuestionRepository questionRepo,
            Userrepo userRepo,
            JwtUtil jwtUtil
    ) {
        this.sessionRepo = sessionRepo;
        this.questionRepo = questionRepo;
        this.userRepo = userRepo;
        this.jwtUtil = jwtUtil;
    }

    /* ================= AUTH ================= */
    private User authUser(String auth) {
        String token = auth.replace("Bearer ", "");
        String email = jwtUtil.extractEmail(token);
        return userRepo.findByEmail(email)
                .orElseThrow();
    }

    /* ================= PREVIEW ================= */
   @GetMapping("/preview")
public Map<String, Object> preview(
        @RequestParam Long examId, // 👉 this is STANDARD ID
        @RequestHeader("Authorization") String auth) {

    User user = authUser(auth);

    // 🔥 FIX: pass standardId
    List<Question> all =
            questionRepo.findByTopic_Subject_Standard_Id(examId);

    RealExamSession session =
            sessionRepo.findByUserIdAndExamId(user.getId(), examId)
                    .orElse(null);

    int used = session == null ? 0 : session.getUsedQuestionIds().size();

    return Map.of(
            "totalQuestions", all.size(),
            "remainingQuestions", Math.max(all.size() - used, 0)
    );
}

    /* ================= START ================= */
@PostMapping("/start")
public ResponseEntity<?> start(
        @RequestBody Map<String, Integer> body,
        @RequestHeader("Authorization") String auth) {

    User user = authUser(auth);

    Long standardId = body.get("examId").longValue(); // examId == standardId
    int duration = body.get("duration");

    RealExamSession session =
            sessionRepo.findByUserIdAndExamId(user.getId(), standardId)
                    .orElseGet(() -> {
                        RealExamSession s = new RealExamSession();
                        s.setUserId(user.getId());
                        s.setExamId(standardId);
                        s.setStandardId(standardId); // ✅🔥 FIX
                        s.setStatus(RealExamSession.Status.ACTIVE);
                        return s;
                    });

    session.setAttemptCount(session.getAttemptCount() + 1);
    session.setStartedAt(LocalDateTime.now());
    session.setDuration(duration);
    session.setDeadlineAt(session.getStartedAt().plusSeconds(duration));

    List<Question> all =
            questionRepo.findByTopic_Subject_Standard_Id(standardId);

    Set<Long> used = session.getUsedQuestionIds();

    Map<Long, List<Question>> byTopic = new HashMap<>();

    for (Question q : all) {
        if (used.contains(q.getId())) continue;
        byTopic.computeIfAbsent(
                q.getTopic().getId(),
                k -> new ArrayList<>()
        ).add(q);
    }

    List<Question> selected = new ArrayList<>();
    Random r = new Random();

    for (List<Question> list : byTopic.values()) {
        Collections.shuffle(list, r);
        selected.addAll(list.stream().limit(10).toList());
    }

    if (selected.isEmpty()) {
        session.setStatus(RealExamSession.Status.COMPLETED);
        sessionRepo.save(session);

        return ResponseEntity.status(HttpStatus.GONE)
                .body(Map.of(
                        "completed", true,
                        "message", "All questions exhausted"
                ));
    }

    selected.forEach(q -> used.add(q.getId()));
    sessionRepo.save(session);

    return ResponseEntity.ok(Map.of(
            "sessionId", session.getId(),
            "deadlineAt", session.getDeadlineAt(),
            "questions", selected.stream()
                    .map(q -> new QuestionResponse(
                            q.getId(),
                            q.getQuestion(),
                            q.getOptions(),
                            q.getCorrect(),
                            q.getTopic().getId(),
                            q.getImageUrl()
                    ))
                    .toList()
    ));
}
    /* ================= SUBMIT ================= */
  @PostMapping("/submit/{sessionId}")
public ResponseEntity<?> submitRealExam(
        @PathVariable Long sessionId,
        @RequestBody Map<Long, Integer> answers,
        @RequestHeader("Authorization") String auth) {

    User user = authUser(auth);

    RealExamSession session =
            sessionRepo.findById(sessionId).orElseThrow();

    if (!session.getUserId().equals(user.getId())) {
        return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
    }

    int total = answers.size();
    int correct = 0;
    List<String> weakTopics = new ArrayList<>();

    for (Map.Entry<Long, Integer> e : answers.entrySet()) {
        Question q = questionRepo.findById(e.getKey()).orElse(null);
        if (q == null) continue;

        if (q.getCorrect() == e.getValue()) {
            correct++;
        } else {
            weakTopics.add(q.getTopic().getName());
        }
    }

    int wrong = total - correct;
    double scorePercent =
            total == 0 ? 0 : (correct * 100.0) / total;

    /* ================= 🔥 CRITICAL FIX ================= */

    session.setTotal(total);
    session.setCorrect(correct);
    session.setWrong(wrong);
    session.setScorePercent(scorePercent);

    session.setEndTime(LocalDateTime.now()); // REAL submit time
    session.setStatus(RealExamSession.Status.COMPLETED);

    sessionRepo.save(session);

    /* =================================================== */

    return ResponseEntity.ok(Map.of(
        "total", total,
        "correct", correct,
        "wrong", wrong,
        "weakTopics", weakTopics,
        "aiRecommendation", "",
        "attemptId", sessionId
    ));
}
}