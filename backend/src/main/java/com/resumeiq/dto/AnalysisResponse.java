package com.resumeiq.dto;

import java.time.LocalDateTime;
import java.util.List;

public class AnalysisResponse {
    private Long id;
    private Long resumeId;
    private String resumeFilename;
    private Long jobDescriptionId;
    private String jobTitle;
    private String companyName;
    private Double overallScore;
    private Double skillMatchScore;
    private Double textSimilarityScore;
    private LocalDateTime analysisDate;

    private List<SkillDto> matchedSkills;
    private List<SkillDto> missingSkills;
    private List<SkillDto> partialSkills;
    private List<SuggestionDto> suggestions;
    private List<QuestionDto> interviewQuestions;

    public AnalysisResponse() {}

    public static class SkillDto {
        private String name;
        private String category;
        private String status;
        private String priority;

        public SkillDto() {}
        public SkillDto(String name, String category, String status, String priority) {
            this.name = name;
            this.category = category;
            this.status = status;
            this.priority = priority;
        }

        public String getName() { return name; }
        public void setName(String name) { this.name = name; }
        public String getCategory() { return category; }
        public void setCategory(String category) { this.category = category; }
        public String getStatus() { return status; }
        public void setStatus(String status) { this.status = status; }
        public String getPriority() { return priority; }
        public void setPriority(String priority) { this.priority = priority; }
    }

    public static class SuggestionDto {
        private String type;
        private String originalText;
        private String suggestionText;
        private String explanation;

        public SuggestionDto() {}
        public SuggestionDto(String type, String originalText, String suggestionText, String explanation) {
            this.type = type;
            this.originalText = originalText;
            this.suggestionText = suggestionText;
            this.explanation = explanation;
        }

        public String getType() { return type; }
        public void setType(String type) { this.type = type; }
        public String getOriginalText() { return originalText; }
        public void setOriginalText(String originalText) { this.originalText = originalText; }
        public String getSuggestionText() { return suggestionText; }
        public void setSuggestionText(String suggestionText) { this.suggestionText = suggestionText; }
        public String getExplanation() { return explanation; }
        public void setExplanation(String explanation) { this.explanation = explanation; }
    }

    public static class QuestionDto {
        private String question;
        private String difficulty;
        private String category;
        private String answerStructure;

        public QuestionDto() {}
        public QuestionDto(String question, String difficulty, String category, String answerStructure) {
            this.question = question;
            this.difficulty = difficulty;
            this.category = category;
            this.answerStructure = answerStructure;
        }

        public String getQuestion() { return question; }
        public void setQuestion(String question) { this.question = question; }
        public String getDifficulty() { return difficulty; }
        public void setDifficulty(String difficulty) { this.difficulty = difficulty; }
        public String getCategory() { return category; }
        public void setCategory(String category) { this.category = category; }
        public String getAnswerStructure() { return answerStructure; }
        public void setAnswerStructure(String answerStructure) { this.answerStructure = answerStructure; }
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getResumeId() { return resumeId; }
    public void setResumeId(Long resumeId) { this.resumeId = resumeId; }

    public String getResumeFilename() { return resumeFilename; }
    public void setResumeFilename(String resumeFilename) { this.resumeFilename = resumeFilename; }

    public Long getJobDescriptionId() { return jobDescriptionId; }
    public void setJobDescriptionId(Long jobDescriptionId) { this.jobDescriptionId = jobDescriptionId; }

    public String getJobTitle() { return jobTitle; }
    public void setJobTitle(String jobTitle) { this.jobTitle = jobTitle; }

    public String getCompanyName() { return companyName; }
    public void setCompanyName(String companyName) { this.companyName = companyName; }

    public Double getOverallScore() { return overallScore; }
    public void setOverallScore(Double overallScore) { this.overallScore = overallScore; }

    public Double getSkillMatchScore() { return skillMatchScore; }
    public void setSkillMatchScore(Double skillMatchScore) { this.skillMatchScore = skillMatchScore; }

    public Double getTextSimilarityScore() { return textSimilarityScore; }
    public void setTextSimilarityScore(Double textSimilarityScore) { this.textSimilarityScore = textSimilarityScore; }

    public LocalDateTime getAnalysisDate() { return analysisDate; }
    public void setAnalysisDate(LocalDateTime analysisDate) { this.analysisDate = analysisDate; }

    public List<SkillDto> getMatchedSkills() { return matchedSkills; }
    public void setMatchedSkills(List<SkillDto> matchedSkills) { this.matchedSkills = matchedSkills; }

    public List<SkillDto> getMissingSkills() { return missingSkills; }
    public void setMissingSkills(List<SkillDto> missingSkills) { this.missingSkills = missingSkills; }

    public List<SkillDto> getPartialSkills() { return partialSkills; }
    public void setPartialSkills(List<SkillDto> partialSkills) { this.partialSkills = partialSkills; }

    public List<SuggestionDto> getSuggestions() { return suggestions; }
    public void setSuggestions(List<SuggestionDto> suggestions) { this.suggestions = suggestions; }

    public List<QuestionDto> getInterviewQuestions() { return interviewQuestions; }
    public void setInterviewQuestions(List<QuestionDto> interviewQuestions) { this.interviewQuestions = interviewQuestions; }
}
