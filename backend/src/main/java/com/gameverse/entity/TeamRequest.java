package com.gameverse.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "team_requests")
@Data
public class TeamRequest {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "player_id")
    private User player;

    @ManyToOne
    @JoinColumn(name = "team_id")
    private Team team;

    private String status; // PENDING, ACCEPTED, REJECTED
}
