package com.gameverse.repository;

import com.gameverse.entity.Reward;
import com.gameverse.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface RewardRepository extends JpaRepository<Reward, Long> {
    List<Reward> findByUser(User user);
}
