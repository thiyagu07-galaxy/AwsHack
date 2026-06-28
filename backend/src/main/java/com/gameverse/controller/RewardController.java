package com.gameverse.controller;

import com.gameverse.entity.Reward;
import com.gameverse.service.RewardService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/rewards")
@CrossOrigin(origins = "*")
public class RewardController {
    @Autowired
    private RewardService rewardService;

    @GetMapping
    public List<Reward> getAllRewards() {
        return rewardService.getAllRewards();
    }

    @PostMapping
    public ResponseEntity<Reward> distributeReward(@RequestBody Reward reward) {
        return ResponseEntity.ok(rewardService.distributeReward(reward));
    }
}
