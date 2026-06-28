package com.gameverse.service;

import com.gameverse.entity.Notification;
import com.gameverse.repository.NotificationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class NotificationService {
    @Autowired
    private NotificationRepository notificationRepository;

    public List<Notification> getAllNotifications() {
        return notificationRepository.findAll();
    }

    public Notification sendNotification(Notification notification) {
        return notificationRepository.save(notification);
    }
}
