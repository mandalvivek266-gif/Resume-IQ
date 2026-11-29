package com.resumeiq.dto;

import java.time.LocalDateTime;

public class ResumeResponse {
    private Long id;
    private String originalFilename;
    private String extractedTextSnippet;
    private LocalDateTime uploadDate;

    public ResumeResponse() {}
    public ResumeResponse(Long id, String originalFilename, String extractedTextSnippet, LocalDateTime uploadDate) {
        this.id = id;
        this.originalFilename = originalFilename;
        this.extractedTextSnippet = extractedTextSnippet;
        this.uploadDate = uploadDate;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getOriginalFilename() { return originalFilename; }
    public void setOriginalFilename(String originalFilename) { this.originalFilename = originalFilename; }

    public String getExtractedTextSnippet() { return extractedTextSnippet; }
    public void setExtractedTextSnippet(String extractedTextSnippet) { this.extractedTextSnippet = extractedTextSnippet; }

    public LocalDateTime getUploadDate() { return uploadDate; }
    public void setUploadDate(LocalDateTime uploadDate) { this.uploadDate = uploadDate; }
}
