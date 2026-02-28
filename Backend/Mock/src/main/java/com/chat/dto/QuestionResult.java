package com.chat.dto;

import java.util.List;

public class QuestionResult {

    private String question;
    private String status;
    private List<String> missingPoints;

    public QuestionResult() {
    }

    public QuestionResult(String question, String status, List<String> missingPoints) {
        this.question = question;
        this.status = status;
        this.missingPoints = missingPoints;
    }

    public String getQuestion() {
        return question;
    }

    public void setQuestion(String question) {
        this.question = question;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public List<String> getMissingPoints() {
        return missingPoints;
    }

    public void setMissingPoints(List<String> missingPoints) {
        this.missingPoints = missingPoints;
    }

    @Override
    public String toString() {
        return "QuestionResult{" +
                "question='" + question + '\'' +
                ", status='" + status + '\'' +
                ", missingPoints=" + missingPoints +
                '}';
    }
}