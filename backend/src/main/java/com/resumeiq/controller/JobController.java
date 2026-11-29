package com.resumeiq.controller;

import com.resumeiq.dto.JobRequest;
import com.resumeiq.dto.JobResponse;
import com.resumeiq.entity.JobDescription;
import com.resumeiq.entity.User;
import com.resumeiq.service.JobService;
import com.resumeiq.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/jobs")
public class JobController {

    private final JobService jobService;
    private final UserService userService;

    public JobController(JobService jobService, UserService userService) {
        this.jobService = jobService;
        this.userService = userService;
    }

    @PostMapping
    public ResponseEntity<?> createJob(@RequestBody JobRequest request, Authentication authentication) {
        User user = userService.getUserByEmail(authentication.getName());
        JobResponse response = jobService.createJobDescription(request, user);
        return ResponseEntity.ok(response);
    }

    @GetMapping
    public ResponseEntity<List<JobResponse>> getUserJobs(Authentication authentication) {
        User user = userService.getUserByEmail(authentication.getName());
        return ResponseEntity.ok(jobService.getUserJobDescriptions(user.getId()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getJobById(@PathVariable Long id, Authentication authentication) {
        try {
            User user = userService.getUserByEmail(authentication.getName());
            JobDescription job = jobService.getJobById(id, user.getId());
            return ResponseEntity.ok(new JobResponse(job.getId(), job.getJobTitle(), job.getCompanyName(), job.getDescription(), job.getCreatedAt()));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteJob(@PathVariable Long id, Authentication authentication) {
        try {
            User user = userService.getUserByEmail(authentication.getName());
            jobService.deleteJob(id, user.getId());
            return ResponseEntity.ok(Map.of("message", "Job description deleted successfully"));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.notFound().build();
        }
    }
}
