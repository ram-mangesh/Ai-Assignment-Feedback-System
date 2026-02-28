package com.chat.repo;

import java.util.Collection;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.chat.dto.ExamResponse;
import com.chat.entity.Standard;
//com.chat.repo.StandardRepo

public interface StandardRepo extends JpaRepository<Standard, Long> {

 Optional<Standard> findByNameIgnoreCase(String name);
}