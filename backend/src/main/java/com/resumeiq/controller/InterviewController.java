package com.resumeiq.controller;

import com.resumeiq.dto.AnalysisResponse;
import com.resumeiq.entity.User;
import com.resumeiq.service.AnalysisService;
import com.resumeiq.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/interview")
public class InterviewController {

    private final AnalysisService analysisService;
    private final UserService userService;

    public InterviewController(AnalysisService analysisService, UserService userService) {
        this.analysisService = analysisService;
        this.userService = userService;
    }

    @GetMapping("/{analysisId}")
    public ResponseEntity<?> getInterviewQuestions(
            @PathVariable Long analysisId,
            Authentication authentication) {
        try {
            User user = userService.getUserByEmail(authentication.getName());
            AnalysisResponse response = analysisService.getAnalysisById(analysisId, user.getId());
            return ResponseEntity.ok(response.getInterviewQuestions());
        } catch (IllegalArgumentException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @PostMapping("/generate/{analysisId}")
    public ResponseEntity<?> generateInterviewQuestions(
            @PathVariable Long analysisId,
            Authentication authentication) {
        try {
            User user = userService.getUserByEmail(authentication.getName());
            AnalysisResponse response = analysisService.getAnalysisById(analysisId, user.getId());
            return ResponseEntity.ok(response.getInterviewQuestions());
        } catch (IllegalArgumentException e) {
            return ResponseEntity.notFound().build();
        }
    }
}
