package com.chat.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.chat.dto.AssignmentResponse;
import com.chat.dto.AssignmentSubmission; // ✅ ENTITY
import com.chat.repo.AssignmentRepo;
import com.chat.repo.AssignmentSubmissionRepo;
@RestController
@RequestMapping("/api/user/assignments")
public class UserAssignmentController {

    private final AssignmentRepo assignmentRepo;
    private final AssignmentSubmissionRepo submissionRepo;

    public UserAssignmentController(
            AssignmentRepo assignmentRepo,
            AssignmentSubmissionRepo submissionRepo
    ) {
        this.assignmentRepo = assignmentRepo;
        this.submissionRepo = submissionRepo;
    }

    @GetMapping
    public List<AssignmentResponse> getAssignmentsForStandard(
            @RequestParam Long standardId,
            @RequestParam Long studentId
    ) {
        return assignmentRepo
                .findByStandard_IdAndPublishedTrueAndClosedFalse(standardId)
                .stream()
                .map(a -> {

                    AssignmentSubmission sub =
                            submissionRepo
                                    .findTopByAssignment_IdAndStudent_IdOrderBySubmittedAtDesc(
                                            a.getId(), studentId
                                    )
                                    .orElse(null);

                    return new AssignmentResponse(
                            a.getId(),
                            a.getTitle(),
                            a.getSubject().getId(),
                            a.getSubject().getName(),
                            a.getDueDate(),              // ✅ now works
                            a.getFileUrl(),              // ✅ now works
                            sub != null ? sub.getStatus() : "NOT_SUBMITTED",
                            sub != null ? sub.getTeacherComment() : null
                    );
                })
                .toList();
    }
}