package com.chat.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.chat.dto.SubjectRequest;
import com.chat.entity.Standard;
import com.chat.entity.Subject;
import com.chat.repo.StandardRepo;
import com.chat.repo.SubjectRepository;
@RestController
@RequestMapping("/api/admin/subjects")
public class AdminSubjectController {

    private final SubjectRepository subjectRepo;
    private final StandardRepo standardRepo;

    public AdminSubjectController(
            SubjectRepository subjectRepo,
            StandardRepo standardRepo
    ) {
        this.subjectRepo = subjectRepo;
        this.standardRepo = standardRepo;
    }

    @PostMapping
    public Subject add(@RequestBody SubjectRequest req) {

        Standard std = standardRepo.findById(req.getStandardId())
                .orElseThrow(() -> new RuntimeException("STD not found"));

        Subject subject = new Subject();
        subject.setName(req.getName());
        subject.setStandard(std);

        return subjectRepo.save(subject);
    }

    @GetMapping
    public List<Subject> getByStandard(@RequestParam Long standardId) {
        return subjectRepo.findByStandardId(standardId);
    }

    @PutMapping("/{id}")
    public Subject update(@PathVariable Long id, @RequestBody SubjectRequest req) {
        Subject s = subjectRepo.findById(id).orElseThrow();
        s.setName(req.getName());
        return subjectRepo.save(s);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        subjectRepo.deleteById(id);
    }
}