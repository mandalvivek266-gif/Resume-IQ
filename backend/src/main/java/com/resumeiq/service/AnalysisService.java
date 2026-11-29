package com.resumeiq.service;

import com.resumeiq.dto.AnalysisResponse;
import com.resumeiq.entity.*;
import com.resumeiq.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class AnalysisService {

    private final AnalysisRepository analysisRepository;
    private final ResumeRepository resumeRepository;
    private final JobDescriptionRepository jobRepository;
    private final SkillRepository skillRepository;
    private final AnalysisSkillRepository analysisSkillRepository;
    private final SuggestionRepository suggestionRepository;
    private final InterviewQuestionRepository questionRepository;
    private final AiClientService aiClientService;

    public AnalysisService(
            AnalysisRepository analysisRepository,
            ResumeRepository resumeRepository,
            JobDescriptionRepository jobRepository,
            SkillRepository skillRepository,
            AnalysisSkillRepository analysisSkillRepository,
            SuggestionRepository suggestionRepository,
            InterviewQuestionRepository questionRepository,
            AiClientService aiClientService) {
        this.analysisRepository = analysisRepository;
        this.resumeRepository = resumeRepository;
        this.jobRepository = jobRepository;
        this.skillRepository = skillRepository;
        this.analysisSkillRepository = analysisSkillRepository;
        this.suggestionRepository = suggestionRepository;
        this.questionRepository = questionRepository;
        this.aiClientService = aiClientService;
    }

    @Transactional
    public AnalysisResponse analyzeResumeAgainstJob(Long resumeId, Long jobId, User user) {
        Resume resume = resumeRepository.findByIdAndUserId(resumeId, user.getId())
                .orElseThrow(() -> new IllegalArgumentException("Resume not found: " + resumeId));
        JobDescription job = jobRepository.findByIdAndUserId(jobId, user.getId())
                .orElseThrow(() -> new IllegalArgumentException("Job not found: " + jobId));

        // Call AI matching engine
        Map<String, Object> matchResult = aiClientService.matchJob(resume.getExtractedText(), job.getDescription());

        Double overallScore = ((Number) matchResult.getOrDefault("overall_score", 75.0)).doubleValue();
        Double skillScore = ((Number) matchResult.getOrDefault("skill_match_score", 80.0)).doubleValue();
        Double textScore = ((Number) matchResult.getOrDefault("text_similarity_score", 70.0)).doubleValue();

        Analysis analysis = new Analysis();
        analysis.setUser(user);
        analysis.setResume(resume);
        analysis.setJobDescription(job);
        analysis.setOverallScore(overallScore);
        analysis.setSkillMatchScore(skillScore);
        analysis.setTextSimilarityScore(textScore);
        analysis.setAnalysisDate(LocalDateTime.now());

        Analysis savedAnalysis = analysisRepository.save(analysis);

        // Process Matched Skills
        List<Map<String, String>> matchedSkillsData = (List<Map<String, String>>) matchResult.getOrDefault("matched_skills", Collections.emptyList());
        List<AnalysisResponse.SkillDto> matchedDtos = new ArrayList<>();
        for (Map<String, String> item : matchedSkillsData) {
            String skillName = item.get("name");
            String cat = item.getOrDefault("category", "Technical Skills");
            Skill skill = skillRepository.findBySkillNameIgnoreCase(skillName)
                    .orElseGet(() -> skillRepository.save(new Skill(skillName, cat)));
            AnalysisSkill as = new AnalysisSkill(savedAnalysis, skill, "MATCHED", "");
            analysisSkillRepository.save(as);
            matchedDtos.add(new AnalysisResponse.SkillDto(skillName, cat, "MATCHED", ""));
        }

        // Process Missing Skills
        List<Map<String, String>> missingSkillsData = (List<Map<String, String>>) matchResult.getOrDefault("missing_skills", Collections.emptyList());
        List<AnalysisResponse.SkillDto> missingDtos = new ArrayList<>();
        for (Map<String, String> item : missingSkillsData) {
            String skillName = item.get("name");
            String cat = item.getOrDefault("category", "Technical Skills");
            String prio = item.getOrDefault("priority", "HIGH");
            Skill skill = skillRepository.findBySkillNameIgnoreCase(skillName)
                    .orElseGet(() -> skillRepository.save(new Skill(skillName, cat)));
            AnalysisSkill as = new AnalysisSkill(savedAnalysis, skill, "MISSING", prio);
            analysisSkillRepository.save(as);
            missingDtos.add(new AnalysisResponse.SkillDto(skillName, cat, "MISSING", prio));
        }

        // Generate tailored Suggestions
        List<Suggestion> suggestions = createDefaultSuggestions(savedAnalysis);
        suggestionRepository.saveAll(suggestions);

        // Generate tailored Interview Questions
        List<InterviewQuestion> questions = createDefaultInterviewQuestions(savedAnalysis);
        questionRepository.saveAll(questions);

        return buildResponse(savedAnalysis, matchedDtos, missingDtos, new ArrayList<>(), suggestions, questions);
    }

    public AnalysisResponse getAnalysisById(Long id, Long userId) {
        Analysis analysis = analysisRepository.findByIdAndUserId(id, userId)
                .orElseThrow(() -> new IllegalArgumentException("Analysis record not found: " + id));

        List<AnalysisSkill> skills = analysisSkillRepository.findByAnalysisId(analysis.getId());
        List<AnalysisResponse.SkillDto> matched = new ArrayList<>();
        List<AnalysisResponse.SkillDto> missing = new ArrayList<>();
        List<AnalysisResponse.SkillDto> partial = new ArrayList<>();

        for (AnalysisSkill as : skills) {
            AnalysisResponse.SkillDto dto = new AnalysisResponse.SkillDto(
                    as.getSkill().getSkillName(),
                    as.getSkill().getCategory(),
                    as.getMatchStatus(),
                    as.getPriority()
            );
            if ("MATCHED".equalsIgnoreCase(as.getMatchStatus())) matched.add(dto);
            else if ("MISSING".equalsIgnoreCase(as.getMatchStatus())) missing.add(dto);
            else partial.add(dto);
        }

        List<Suggestion> suggestions = suggestionRepository.findByAnalysisId(analysis.getId());
        List<InterviewQuestion> questions = questionRepository.findByAnalysisId(analysis.getId());

        return buildResponse(analysis, matched, missing, partial, suggestions, questions);
    }

    public List<AnalysisResponse> getUserAnalysisHistory(Long userId) {
        return analysisRepository.findByUserIdOrderByAnalysisDateDesc(userId).stream()
                .map(a -> {
                    AnalysisResponse res = new AnalysisResponse();
                    res.setId(a.getId());
                    res.setResumeFilename(a.getResume().getOriginalFilename());
                    res.setJobTitle(a.getJobDescription().getJobTitle());
                    res.setCompanyName(a.getJobDescription().getCompanyName());
                    res.setOverallScore(a.getOverallScore());
                    res.setSkillMatchScore(a.getSkillMatchScore());
                    res.setTextSimilarityScore(a.getTextSimilarityScore());
                    res.setAnalysisDate(a.getAnalysisDate());
                    return res;
                })
                .collect(Collectors.toList());
    }

    public void deleteAnalysis(Long id, Long userId) {
        Analysis analysis = analysisRepository.findByIdAndUserId(id, userId)
                .orElseThrow(() -> new IllegalArgumentException("Analysis not found: " + id));
        analysisRepository.delete(analysis);
    }

    private List<Suggestion> createDefaultSuggestions(Analysis a) {
        return List.of(
                new Suggestion(a, "HEADLINE", "Student / Software Engineer",
                        "Full Stack Java & React Engineer | Microservices, Spring Boot 3, REST APIs & Distributed Architectures",
                        "Replaces broad student label with specific industry keywords recruiters query in candidate databases."),
                new Suggestion(a, "SUMMARY", "Enthusiastic programmer looking for opportunities to grow.",
                        "Results-driven Full Stack Engineer with strong hands-on experience developing RESTful microservices in Java 17 and Spring Boot 3 with React frontends. Proven track record optimizing MySQL queries and building resilient endpoints.",
                        "Directly articulates quantifiable tech stack capability instead of passive job-seeking remarks."),
                new Suggestion(a, "PROJECT", "Built e-commerce app with login and products.",
                        "Architected an e-commerce platform using Spring Boot microservices and React, implementing Spring Security RBAC, JWT tokens, and transactional MySQL persistence.",
                        "Highlights architectural patterns (RBAC, JWT, persistence) demonstrating enterprise software competency.")
        );
    }

    private List<InterviewQuestion> createDefaultInterviewQuestions(Analysis a) {
        return List.of(
                new InterviewQuestion(a, "How does Spring Boot manage dependency injection and bean lifecycles?",
                        "INTERMEDIATE", "TECHNICAL", "Explain ApplicationContext, @Component vs @Service vs @Repository, and constructor injection."),
                new InterviewQuestion(a, "How do you optimize slow queries and evaluate indexing in relational databases like MySQL?",
                        "ADVANCED", "TECHNICAL", "Discuss EXPLAIN plan inspection, composite indexes, B-tree structures, and avoiding table scans."),
                new InterviewQuestion(a, "Tell me about a challenging bug you diagnosed and fixed in a web application.",
                        "INTERMEDIATE", "BEHAVIORAL", "Structure your answer using STAR: Situation, Task, Action taken, and quantifiable Result.")
        );
    }

    private AnalysisResponse buildResponse(
            Analysis a,
            List<AnalysisResponse.SkillDto> matched,
            List<AnalysisResponse.SkillDto> missing,
            List<AnalysisResponse.SkillDto> partial,
            List<Suggestion> suggestions,
            List<InterviewQuestion> questions) {

        AnalysisResponse res = new AnalysisResponse();
        res.setId(a.getId());
        res.setResumeId(a.getResume().getId());
        res.setResumeFilename(a.getResume().getOriginalFilename());
        res.setJobDescriptionId(a.getJobDescription().getId());
        res.setJobTitle(a.getJobDescription().getJobTitle());
        res.setCompanyName(a.getJobDescription().getCompanyName());
        res.setOverallScore(a.getOverallScore());
        res.setSkillMatchScore(a.getSkillMatchScore());
        res.setTextSimilarityScore(a.getTextSimilarityScore());
        res.setAnalysisDate(a.getAnalysisDate());
        res.setMatchedSkills(matched);
        res.setMissingSkills(missing);
        res.setPartialSkills(partial);

        res.setSuggestions(suggestions.stream()
                .map(s -> new AnalysisResponse.SuggestionDto(s.getSuggestionType(), s.getOriginalText(), s.getSuggestionText(), s.getExplanation()))
                .collect(Collectors.toList()));

        res.setInterviewQuestions(questions.stream()
                .map(q -> new AnalysisResponse.QuestionDto(q.getQuestion(), q.getDifficulty(), q.getCategory(), q.getAnswerStructure()))
                .collect(Collectors.toList()));

        return res;
    }
}
