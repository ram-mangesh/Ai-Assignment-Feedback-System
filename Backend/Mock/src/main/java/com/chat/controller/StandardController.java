package com.chat.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.chat.entity.Standard;
import com.chat.repo.StandardRepo;
@RestController
@RequestMapping("/api/admin/standards")
public class StandardController {

    private final StandardRepo repo;

    public StandardController(StandardRepo repo) {
        this.repo = repo;
    }

    @PostMapping
    public Standard create(@RequestBody Standard s) {
        return repo.save(s);
    }

    @GetMapping
    public List<Standard> all() {
        return repo.findAll();
    }

    @PutMapping("/{id}")
    public Standard update(@PathVariable Long id, @RequestBody Standard s) {
        Standard db = repo.findById(id).orElseThrow();
        db.setName(s.getName());
        return repo.save(db);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        repo.deleteById(id);
    }
}