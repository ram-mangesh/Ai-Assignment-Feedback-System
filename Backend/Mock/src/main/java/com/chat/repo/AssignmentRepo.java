package com.chat.repo;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.chat.entity.Assignment;

public interface AssignmentRepo extends JpaRepository<Assignment, Long> {

	// AssignmentRepo.java
	List<Assignment> findByStandard_IdAndPublishedTrueAndClosedFalse(Long standardId);
    List<Assignment> findByClosedFalse();
}