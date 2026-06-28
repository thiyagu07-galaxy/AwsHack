package com.gameverse.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "rewards")
@Data
public class Reward {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String type; // COINS, BADGES, MVP, TROPHY, CASH
    private String criteria; // Top 1, Top 3, Most Wins, etc.
    private String name;
    private String value;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;
}
