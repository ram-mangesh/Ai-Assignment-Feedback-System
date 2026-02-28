package com.chat.scheduler;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import com.chat.entity.Assignment;
import com.chat.repo.AssignmentRepo;

@Component
public class AssignmentScheduler {

    private final AssignmentRepo repo;

    public AssignmentScheduler(AssignmentRepo repo) {
        this.repo = repo;
    }

    // ⏰ Every 5 minutes
    @Scheduled(fixedRate = 300000)
    public void autoCloseAndReminder() {

        List<Assignment> list = repo.findByClosedFalse();

        for (Assignment a : list) {

            // 🔔 Reminder (1 day before)
            if (LocalDateTime.now().plusDays(1).isAfter(a.getDueDate())
                    && LocalDateTime.now().isBefore(a.getDueDate())) {

                System.out.println("🔔 Reminder: '" + a.getTitle() +
                        "' due tomorrow for " + a.getStandard().getName());
            }

            // ❌ Auto close
            if (LocalDateTime.now().isAfter(a.getDueDate())) {
                a.setClosed(true);
                repo.save(a);
                System.out.println("❌ Assignment closed: " + a.getTitle());
            }
        }
    }
}