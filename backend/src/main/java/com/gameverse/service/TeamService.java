package com.gameverse.service;

import com.gameverse.entity.Team;
import com.gameverse.entity.User;
import com.gameverse.repository.TeamRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class TeamService {
    @Autowired
    private TeamRepository teamRepository;

    public List<Team> getAllTeams() {
        return teamRepository.findAll();
    }

    public Team createTeam(Team team) {
        return teamRepository.save(team);
    }

    public void addMember(Team team, User user) {
        user.setTeamName(team.getName());
        teamRepository.save(team);
    }
}
