package com.gameverse.service;

import com.gameverse.entity.Reward;
import com.gameverse.repository.RewardRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class RewardService {
    @Autowired
    private RewardRepository rewardRepository;

    public List<Reward> getAllRewards() {
        return rewardRepository.findAll();
    }

    public Reward distributeReward(Reward reward) {
        return rewardRepository.save(reward);
    }
}
