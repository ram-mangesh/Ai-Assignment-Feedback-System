
package com.chat.dto;

import java.util.List;

public class QuestionResponse {

    private Long id;
    private String question;
    private List<String> options;
    private int correct;
    private Long topicId;
    private String imageUrl;


    public QuestionResponse(
            Long id,
            String question,
            List<String> options,
            int correct,
            Long topicId,
            String imageUrl
    ) {
        this.id = id;
        this.question = question;
        this.options = options;
        this.correct = correct;
        this.topicId = topicId;
        this.imageUrl =imageUrl;
    }


	public Long getId() {
		return id;
	}


	public String getQuestion() {
		return question;
	}


	public List<String> getOptions() {
		return options;
	}


	public int getCorrect() {
		return correct;
	}


	public Long getTopicId() {
		return topicId;
	}


	public String getImageUrl() {
		return imageUrl;
	}

    // ✅ GETTERS (REQUIRED)

    
}
