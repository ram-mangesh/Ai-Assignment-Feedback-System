package com.chat.controller;

import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Map;
import java.util.UUID;

import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.chat.entity.Assignment;
import com.chat.repo.AssignmentRepo;
import com.chat.repo.StandardRepo;
import com.chat.repo.SubjectRepository;

@RestController
@RequestMapping("/api/admin/assignments")
public class AssignmentController {

    private final AssignmentRepo assignmentRepo;
    private final StandardRepo standardRepo;
    private final SubjectRepository subjectRepo;

    public AssignmentController(
            AssignmentRepo assignmentRepo,
            StandardRepo standardRepo,
            SubjectRepository subjectRepo
    ) {
        this.assignmentRepo = assignmentRepo;
        this.standardRepo = standardRepo;
        this.subjectRepo = subjectRepo;
    }

    // ✅ CREATE ASSIGNMENT (FILE + DUE DATE)
    @PostMapping(consumes = "multipart/form-data")
    public Map<String, Object> create(
            @RequestParam String title,
            @RequestParam Long standardId,
            @RequestParam Long subjectId,
            @RequestParam
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME)
            java.time.LocalDateTime dueDate,
            @RequestPart(required = false) MultipartFile file
    ) throws Exception {

        Assignment a = new Assignment();
        a.setTitle(title);
        a.setStandard(standardRepo.findById(standardId).orElseThrow());
        a.setSubject(subjectRepo.findById(subjectId).orElseThrow());
        a.setDueDate(dueDate);
        a.setClosed(false);
        a.setPublished(false);

        // 🔥 FILE UPLOAD
        if (file != null && !file.isEmpty()) {
            String fileName = UUID.randomUUID() + "_" + file.getOriginalFilename();
            Path path = Paths.get("uploads/assignments/" + fileName);
            Files.createDirectories(path.getParent());
            Files.write(path, file.getBytes());
            a.setFileUrl("/uploads/assignments/" + fileName);
        }

        assignmentRepo.save(a);

        // ✅ SAFE RESPONSE (NO ENTITY SERIALIZATION)
        return Map.of(
                "id", a.getId(),
                "message", "Assignment created successfully"
        );
    }

    // ✅ PUBLISH ASSIGNMENT
    @PutMapping("/{id}/publish")
    public void publish(@PathVariable Long id) {
        Assignment a = assignmentRepo.findById(id).orElseThrow();
        a.setPublished(true);
        assignmentRepo.save(a);
    }
}