package com.gameverse.service;

import com.gameverse.entity.Feedback;
import com.gameverse.repository.FeedbackRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class FeedbackService {
    @Autowired
    private FeedbackRepository feedbackRepository;

    public List<Feedback> getAllFeedback() {
        return feedbackRepository.findAll();
    }

    public Feedback submitFeedback(Feedback feedback) {
        return feedbackRepository.save(feedback);
    }

    public Feedback replyToFeedback(Long id, String reply) {
        Feedback fb = feedbackRepository.findById(id).orElseThrow(() -> new RuntimeException("Feedback not found"));
        fb.setReply(reply);
        return feedbackRepository.save(fb);
    }
}
