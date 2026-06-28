package com.gameverse.repository;

import com.gameverse.entity.Notification;
import com.gameverse.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface NotificationRepository extends JpaRepository<Notification, Long> {
    List<Notification> findByRecipientRoleOrRecipientUser(String role, User user);
}
