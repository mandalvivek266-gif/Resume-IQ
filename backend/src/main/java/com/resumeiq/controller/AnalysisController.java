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
@RequestMapping("/api")
public class AnalysisController {

    private final AnalysisService analysisService;
    private final UserService userService;

    public AnalysisController(AnalysisService analysisService, UserService userService) {
        this.analysisService = analysisService;
        this.userService = userService;
    }

    @PostMapping("/analyze/{resumeId}")
    public ResponseEntity<?> analyze(
            @PathVariable Long resumeId,
            @RequestParam("jobId") Long jobId,
            Authentication authentication) {
        try {
            User user = userService.getUserByEmail(authentication.getName());
            AnalysisResponse response = analysisService.analyzeResumeAgainstJob(resumeId, jobId, user);
            return ResponseEntity.ok(response);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }

    @GetMapping("/analysis/{id}")
    public ResponseEntity<?> getAnalysis(@PathVariable Long id, Authentication authentication) {
        try {
            User user = userService.getUserByEmail(authentication.getName());
            AnalysisResponse response = analysisService.getAnalysisById(id, user.getId());
            return ResponseEntity.ok(response);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/analysis/history")
    public ResponseEntity<List<AnalysisResponse>> getHistory(Authentication authentication) {
        User user = userService.getUserByEmail(authentication.getName());
        return ResponseEntity.ok(analysisService.getUserAnalysisHistory(user.getId()));
    }

    @DeleteMapping("/analysis/{id}")
    public ResponseEntity<?> deleteAnalysis(@PathVariable Long id, Authentication authentication) {
        try {
            User user = userService.getUserByEmail(authentication.getName());
            analysisService.deleteAnalysis(id, user.getId());
            return ResponseEntity.ok(Map.of("message", "Analysis deleted successfully"));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/reports/{analysisId}")
    public ResponseEntity<?> getReport(@PathVariable Long analysisId, Authentication authentication) {
        try {
            User user = userService.getUserByEmail(authentication.getName());
            AnalysisResponse response = analysisService.getAnalysisById(analysisId, user.getId());
            return ResponseEntity.ok(response);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.notFound().build();
        }
    }
}
