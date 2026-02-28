package com.chat.controller;

import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.UUID;

import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.chat.dto.QuestionRequest;
import com.chat.dto.QuestionResponse;
import com.chat.entity.Question;
import com.chat.entity.Topic;
import com.chat.repo.QuestionRepository;
import com.chat.repo.TopicRepository;
@RestController
@RequestMapping("/api/admin/questions")
public class AdminQuestionController {

    private final QuestionRepository questionRepo;
    private final TopicRepository topicRepo;

    public AdminQuestionController(
            QuestionRepository questionRepo,
            TopicRepository topicRepo
    ) {
        this.questionRepo = questionRepo;
        this.topicRepo = topicRepo;
    }

    @PostMapping(consumes = "multipart/form-data")
    public Question add(
            @RequestParam String question,
            @RequestParam List<String> options,
            @RequestParam int correct,
            @RequestParam Long topicId,
            @RequestPart(required = false) MultipartFile image
    ) throws Exception {

        Topic topic = topicRepo.findById(topicId).orElseThrow();

        Question q = new Question();
        q.setQuestion(question);
        q.setOptions(options);
        q.setCorrect(correct);
        q.setTopic(topic);

        if (image != null && !image.isEmpty()) {
            String file = UUID.randomUUID() + "_" + image.getOriginalFilename();
            Path path = Paths.get("uploads/" + file);
            Files.createDirectories(path.getParent());
            Files.write(path, image.getBytes());
            q.setImageUrl("/uploads/" + file);
        }

        return questionRepo.save(q);
    }

    @GetMapping
    public List<Question> byTopic(@RequestParam Long topicId) {
        return questionRepo.findByTopicId(topicId);
    }
}