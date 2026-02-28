package com.chat.controller;

import org.springframework.web.bind.annotation.*;
import com.chat.entity.Standard;
import com.chat.repo.StandardRepo;

@RestController
@RequestMapping("/api/user/standard")
public class UserStandardController {

    private final StandardRepo standardRepo;

    public UserStandardController(StandardRepo standardRepo) {
        this.standardRepo = standardRepo;
    }

    // Get standard by ID (student's own standard)
    @GetMapping("/{standardId}")
    public Standard getStandard(@PathVariable Long standardId) {
        return standardRepo.findById(standardId)
                .orElseThrow(() -> new RuntimeException("Standard not found"));
    }
}