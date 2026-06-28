package com.gameverse.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.util.List;

@Entity
@Table(name = "teams")
@Data
public class Team {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    @OneToOne
    @JoinColumn(name = "captain_id")
    private User captain;

    @OneToMany(mappedBy = "teamName") // Simulating association through field or mapping
    private List<User> members;

    private Integer wins = 0;
    private Integer losses = 0;
    private Integer points = 0;
}
