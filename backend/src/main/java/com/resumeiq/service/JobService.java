package com.resumeiq.service;

import com.resumeiq.dto.JobRequest;
import com.resumeiq.dto.JobResponse;
import com.resumeiq.entity.JobDescription;
import com.resumeiq.entity.User;
import com.resumeiq.repository.JobDescriptionRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class JobService {

    private final JobDescriptionRepository jobRepository;

    public JobService(JobDescriptionRepository jobRepository) {
        this.jobRepository = jobRepository;
    }

    public JobResponse createJobDescription(JobRequest request, User user) {
        JobDescription job = new JobDescription(
                user,
                request.getJobTitle(),
                request.getCompanyName(),
                request.getDescription()
        );
        JobDescription saved = jobRepository.save(job);
        return new JobResponse(saved.getId(), saved.getJobTitle(), saved.getCompanyName(), saved.getDescription(), saved.getCreatedAt());
    }

    public List<JobResponse> getUserJobDescriptions(Long userId) {
        return jobRepository.findByUserIdOrderByCreatedAtDesc(userId).stream()
                .map(j -> new JobResponse(j.getId(), j.getJobTitle(), j.getCompanyName(), j.getDescription(), j.getCreatedAt()))
                .collect(Collectors.toList());
    }

    public JobDescription getJobById(Long id, Long userId) {
        return jobRepository.findByIdAndUserId(id, userId)
                .orElseThrow(() -> new IllegalArgumentException("Job Description not found with ID: " + id));
    }

    public void deleteJob(Long id, Long userId) {
        JobDescription job = getJobById(id, userId);
        jobRepository.delete(job);
    }
}
