package com.chat.entity;

import java.time.LocalDateTime;
import java.util.List;

import jakarta.persistence.*;

@Entity
@Table(name = "assignments")
public class Assignment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;

    @ManyToOne(optional = false)
    private Standard standard;

    @ManyToOne(optional = false)
    private Subject subject;

    @Column(name = "file_url")
    private String fileUrl;

    @Column(name = "due_date", nullable = false)
    private LocalDateTime dueDate;

    @Column(name = "closed")
    private boolean closed = false;

    private boolean published = false;
    
    @OneToMany(
    	    mappedBy = "assignment",
    	    cascade = CascadeType.ALL,
    	    fetch = FetchType.LAZY
    	)
    	private List<AssignmentQuestion> assignmentQuestions;

    public Long getId() {
        return id;
    }

    public String getTitle() {
        return title;
    }

    public Standard getStandard() {
        return standard;
    }

    public Subject getSubject() {
        return subject;
    }

    public String getFileUrl() {
        return fileUrl;
    }

    public LocalDateTime getDueDate() {
        return dueDate;
    }

    public boolean isClosed() {
        return closed;
    }

    public boolean isPublished() {
        return published;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public void setStandard(Standard standard) {
        this.standard = standard;
    }

    public void setSubject(Subject subject) {
        this.subject = subject;
    }

    public void setFileUrl(String fileUrl) {
        this.fileUrl = fileUrl;
    }

    public void setDueDate(LocalDateTime dueDate) {
        this.dueDate = dueDate;
    }

    public void setClosed(boolean closed) {
        this.closed = closed;
    }

    public void setPublished(boolean published) {
        this.published = published;
    }

	public List<AssignmentQuestion> getAssignmentQuestions() {
		return assignmentQuestions;
	}

	public void setAssignmentQuestions(List<AssignmentQuestion> assignmentQuestions) {
		this.assignmentQuestions = assignmentQuestions;
	}
    
    
}