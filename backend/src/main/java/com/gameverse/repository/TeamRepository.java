package com.gameverse.repository;

import com.gameverse.entity.Team;
import com.gameverse.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface TeamRepository extends JpaRepository<Team, Long> {
    Optional<Team> findByCaptain(User captain);
    Optional<Team> findByName(String name);
}
