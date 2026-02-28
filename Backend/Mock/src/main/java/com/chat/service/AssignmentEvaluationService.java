package com.chat.service;

import com.chat.ai.AiEvaluationService;
import com.chat.dto.AiResult;
import com.chat.entity.Assignment;
import org.springframework.stereotype.Service;

@Service
public class AssignmentEvaluationService {

    private final AiEvaluationService aiEvaluationService;

    public AssignmentEvaluationService(AiEvaluationService aiEvaluationService) {
        this.aiEvaluationService = aiEvaluationService;
    }

  
}