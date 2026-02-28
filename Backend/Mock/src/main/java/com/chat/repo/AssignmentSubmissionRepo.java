package com.chat.repo;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.chat.dto.AssignmentSubmission;

public interface AssignmentSubmissionRepo
extends JpaRepository<AssignmentSubmission, Long> {

List<AssignmentSubmission> findByAssignment_Id(Long assignmentId);

List<AssignmentSubmission> findByAssignment_Standard_IdAndAssignment_Subject_Id(Long standardId, Long subjectId);


// ✅ MUST return Optional
Optional<AssignmentSubmission>
findTopByAssignment_IdAndStudent_IdOrderBySubmittedAtDesc(
    Long assignmentId,
    Long studentId
);
List<AssignmentSubmission> findByAssignment_IdAndStudent_IdOrderBySubmittedAtDesc(Long id, Long studentId);}