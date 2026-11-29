package com.resumeiq.controller;

import com.resumeiq.dto.ResumeResponse;
import com.resumeiq.entity.Resume;
import com.resumeiq.entity.User;
import com.resumeiq.service.ResumeService;
import com.resumeiq.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/resumes")
public class ResumeController {

    private final ResumeService resumeService;
    private final UserService userService;

    public ResumeController(ResumeService resumeService, UserService userService) {
        this.resumeService = resumeService;
        this.userService = userService;
    }

    @PostMapping("/upload")
    public ResponseEntity<?> uploadResume(
            @RequestParam("file") MultipartFile file,
            Authentication authentication) {
        try {
            User user = userService.getUserByEmail(authentication.getName());
            ResumeResponse response = resumeService.uploadResume(file, user);
            return ResponseEntity.ok(response);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        } catch (IOException e) {
            return ResponseEntity.internalServerError().body(Map.of("message", "File upload failed: " + e.getMessage()));
        }
    }

    @GetMapping
    public ResponseEntity<List<ResumeResponse>> getUserResumes(Authentication authentication) {
        User user = userService.getUserByEmail(authentication.getName());
        return ResponseEntity.ok(resumeService.getUserResumes(user.getId()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getResumeById(@PathVariable Long id, Authentication authentication) {
        try {
            User user = userService.getUserByEmail(authentication.getName());
            Resume resume = resumeService.getResumeById(id, user.getId());
            return ResponseEntity.ok(new ResumeResponse(resume.getId(), resume.getOriginalFilename(), resume.getExtractedText(), resume.getUploadDate()));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteResume(@PathVariable Long id, Authentication authentication) {
        try {
            User user = userService.getUserByEmail(authentication.getName());
            resumeService.deleteResume(id, user.getId());
            return ResponseEntity.ok(Map.of("message", "Resume deleted successfully"));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.notFound().build();
        }
    }
}
