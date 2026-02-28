package com.chat.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.chat.dto.AssignmentSubmission;
import com.chat.dto.AssignmentSubmissionDto;
import com.chat.repo.AssignmentSubmissionRepo;

@RestController
@RequestMapping("/api/admin/submissions")
public class AdminSubmissionController {

    private final AssignmentSubmissionRepo submissionRepo;

    public AdminSubmissionController(AssignmentSubmissionRepo submissionRepo) {
        this.submissionRepo = submissionRepo;
    }

    @PutMapping("/{id}/review")
    public void review(
            @PathVariable Long id,
            @RequestParam String status,
            @RequestParam String comment
    ) {
        AssignmentSubmission sub = submissionRepo.findById(id).orElseThrow();
        sub.setStatus(status); // COMPLETED / NEEDS_CORRECTION
        sub.setTeacherComment(comment);
        submissionRepo.save(sub);
    }
    
    @GetMapping("/filter")
    public List<AssignmentSubmissionDto> filter(
            @RequestParam Long standardId,
            @RequestParam Long subjectId
    ) {
        return submissionRepo
            .findByAssignment_Standard_IdAndAssignment_Subject_Id(
                standardId, subjectId
            )
            .stream()
            .map(sub -> new AssignmentSubmissionDto(
                sub.getId(),
                sub.getStudent().getName(),
                sub.getAssignment().getTitle(),
                sub.getFileUrl(),
                sub.getStatus(),
                sub.getTeacherComment()
            ))
            .toList();
    }
    @GetMapping
    public List<AssignmentSubmission> getAllSubmissions() {
        return submissionRepo.findAll();
    }
}