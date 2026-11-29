package com.resumeiq.dto;

import java.time.LocalDateTime;

public class JobResponse {
    private Long id;
    private String jobTitle;
    private String companyName;
    private String description;
    private LocalDateTime createdAt;

    public JobResponse() {}
    public JobResponse(Long id, String jobTitle, String companyName, String description, LocalDateTime createdAt) {
        this.id = id;
        this.jobTitle = jobTitle;
        this.companyName = companyName;
        this.description = description;
        this.createdAt = createdAt;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getJobTitle() { return jobTitle; }
    public void setJobTitle(String jobTitle) { this.jobTitle = jobTitle; }

    public String getCompanyName() { return companyName; }
    public void setCompanyName(String companyName) { this.companyName = companyName; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
