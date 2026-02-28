package com.chat.dto;

public record AiResult(
        int score,
        String feedback,
        String recommendation
) {}