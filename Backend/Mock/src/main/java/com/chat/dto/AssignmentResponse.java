package com.chat.dto;

import java.time.LocalDateTime;
public record AssignmentResponse(
        Long id,
        String title,
        Long subjectId,
        String subjectName,
        LocalDateTime dueDate,
        String fileUrl,
        String submissionStatus,
        String teacherComment
) {}