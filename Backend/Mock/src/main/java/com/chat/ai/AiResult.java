package com.chat.ai;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@JsonIgnoreProperties(ignoreUnknown = true)
public record AiResult(
        int score,
        String feedback,
        String recommendation,
        List<Mistake> mistakes
) {}