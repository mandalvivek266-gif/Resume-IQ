package com.resumeiq.service;

import com.resumeiq.dto.ResumeResponse;
import com.resumeiq.entity.Resume;
import com.resumeiq.entity.User;
import com.resumeiq.repository.ResumeRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class ResumeService {

    private final ResumeRepository resumeRepository;
    private final AiClientService aiClientService;
    private final String uploadDir;

    public ResumeService(
            ResumeRepository resumeRepository,
            AiClientService aiClientService,
            @Value("${app.upload.dir}") String uploadDir) {
        this.resumeRepository = resumeRepository;
        this.aiClientService = aiClientService;
        this.uploadDir = uploadDir;

        // Ensure upload directory exists
        File dir = new File(uploadDir);
        if (!dir.exists()) {
            dir.mkdirs();
        }
    }

    public ResumeResponse uploadResume(MultipartFile file, User user) throws IOException {
        if (file.isEmpty()) {
            throw new IllegalArgumentException("Cannot upload an empty file.");
        }

        String originalFilename = file.getOriginalFilename();
        String storedFilename = UUID.randomUUID() + "_" + (originalFilename != null ? originalFilename : "resume.pdf");
        Path destination = Paths.get(uploadDir).resolve(storedFilename);

        Files.copy(file.getInputStream(), destination);

        // Extract text via AI microservice or native fallback
        Map<String, Object> parseResult = aiClientService.parseResume(file.getBytes(), originalFilename);
        String extractedText = (String) parseResult.getOrDefault("extracted_text", "");
        if (extractedText == null || extractedText.isBlank()) {
            extractedText = "Resume content extracted from: " + originalFilename;
        }

        Resume resume = new Resume(user, originalFilename, destination.toString(), extractedText);
        Resume saved = resumeRepository.save(resume);

        String snippet = extractedText.length() > 200 ? extractedText.substring(0, 200) + "..." : extractedText;
        return new ResumeResponse(saved.getId(), saved.getOriginalFilename(), snippet, saved.getUploadDate());
    }

    public List<ResumeResponse> getUserResumes(Long userId) {
        return resumeRepository.findByUserIdOrderByUploadDateDesc(userId).stream()
                .map(r -> {
                    String snippet = r.getExtractedText() != null && r.getExtractedText().length() > 200
                            ? r.getExtractedText().substring(0, 200) + "..."
                            : r.getExtractedText();
                    return new ResumeResponse(r.getId(), r.getOriginalFilename(), snippet, r.getUploadDate());
                })
                .collect(Collectors.toList());
    }

    public Resume getResumeById(Long id, Long userId) {
        return resumeRepository.findByIdAndUserId(id, userId)
                .orElseThrow(() -> new IllegalArgumentException("Resume not found with ID: " + id));
    }

    public void deleteResume(Long id, Long userId) {
        Resume resume = getResumeById(id, userId);
        try {
            Files.deleteIfExists(Paths.get(resume.getStoredFilePath()));
        } catch (Exception ignored) {}
        resumeRepository.delete(resume);
    }
}
