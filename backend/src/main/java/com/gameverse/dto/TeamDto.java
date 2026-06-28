package com.gameverse.dto;

import lombok.Data;
import java.util.List;

@Data
public class TeamDto {
    private Long id;
    private String name;
    private String captainName;
    private List<String> memberNames;
    private Integer wins;
    private Integer losses;
    private Integer points;
}
