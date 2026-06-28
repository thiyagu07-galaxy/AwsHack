package com.gameverse.dto;

import lombok.Data;

@Data
public class GameDto {
    private Long id;
    private String name;
    private String description;
    private String image;
    private String rules;
    private Integer maxPlayers;
}
