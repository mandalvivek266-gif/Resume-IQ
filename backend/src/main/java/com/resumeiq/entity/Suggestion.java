package com.resumeiq.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "suggestions")
public class Suggestion {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "analysis_id", nullable = false)
    private Analysis analysis;

    @Column(name = "suggestion_type", nullable = false, length = 50)
    private String suggestionType; // HEADLINE, SUMMARY, PROJECT, KEYWORD, FORMAT

    @Lob
    @Column(name = "original_text", columnDefinition = "TEXT")
    private String originalText;

    @Lob
    @Column(name = "suggestion_text", columnDefinition = "TEXT", nullable = false)
    private String suggestionText;

    @Column(name = "explanation", columnDefinition = "TEXT")
    private String explanation;

    public Suggestion() {}

    public Suggestion(Analysis analysis, String suggestionType, String originalText, String suggestionText, String explanation) {
        this.analysis = analysis;
        this.suggestionType = suggestionType;
        this.originalText = originalText;
        this.suggestionText = suggestionText;
        this.explanation = explanation;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Analysis getAnalysis() { return analysis; }
    public void setAnalysis(Analysis analysis) { this.analysis = analysis; }

    public String getSuggestionType() { return suggestionType; }
    public void setSuggestionType(String suggestionType) { this.suggestionType = suggestionType; }

    public String getOriginalText() { return originalText; }
    public void setOriginalText(String originalText) { this.originalText = originalText; }

    public String getSuggestionText() { return suggestionText; }
    public void setSuggestionText(String suggestionText) { this.suggestionText = suggestionText; }

    public String getExplanation() { return explanation; }
    public void setExplanation(String explanation) { this.explanation = explanation; }
}
