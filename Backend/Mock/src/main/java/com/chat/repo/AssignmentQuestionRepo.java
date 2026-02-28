package com.chat.repo;

import org.springframework.data.jpa.repository.JpaRepository;

import com.chat.entity.AssignmentQuestion;

public interface AssignmentQuestionRepo extends JpaRepository<AssignmentQuestion, Long> {


}
