package com.chat.ai;

import java.util.List;

public record Mistake(
        String question,
        List<String> missingPoints
) {}