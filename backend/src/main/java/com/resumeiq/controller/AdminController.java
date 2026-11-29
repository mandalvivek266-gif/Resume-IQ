package com.resumeiq.controller;

import com.resumeiq.dto.UserDto;
import com.resumeiq.entity.User;
import com.resumeiq.repository.AnalysisRepository;
import com.resumeiq.repository.ResumeRepository;
import com.resumeiq.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final UserRepository userRepository;
    private final ResumeRepository resumeRepository;
    private final AnalysisRepository analysisRepository;

    public AdminController(
            UserRepository userRepository,
            ResumeRepository resumeRepository,
            AnalysisRepository analysisRepository) {
        this.userRepository = userRepository;
        this.resumeRepository = resumeRepository;
        this.analysisRepository = analysisRepository;
    }

    @GetMapping("/stats")
    public ResponseEntity<?> getSystemStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalUsers", userRepository.count());
        stats.put("totalResumes", resumeRepository.count());
        stats.put("totalAnalyses", analysisRepository.count());
        stats.put("userRoles", Map.of(
                "USER", userRepository.countByRole("ROLE_USER"),
                "ADMIN", userRepository.countByRole("ROLE_ADMIN")
        ));
        stats.put("systemStatus", "100% Operational");
        return ResponseEntity.ok(stats);
    }

    @GetMapping("/users")
    public ResponseEntity<List<UserDto>> listUsers() {
        List<UserDto> users = userRepository.findAll().stream()
                .map(u -> new UserDto(u.getId(), u.getName(), u.getEmail(), u.getRole()))
                .collect(Collectors.toList());
        return ResponseEntity.ok(users);
    }
}
