package com.gameverse.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Table(name = "notifications")
@Data
public class Notification {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String message;
    private String recipientRole; // ALL, CAPTAINS, PLAYERS, SPECIFIC
    
    @ManyToOne
    @JoinColumn(name = "recipient_id")
    private User recipientUser;

    private LocalDateTime timestamp = LocalDateTime.now();
}
