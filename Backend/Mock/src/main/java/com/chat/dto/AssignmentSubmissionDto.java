package com.chat.dto;

public record AssignmentSubmissionDto(
	    Long id,
	    String studentName,
	    String assignmentTitle,
	    String fileUrl,
	    String status,
	    String teacherComment
	) {}
