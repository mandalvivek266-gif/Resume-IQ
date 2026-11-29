package com.resumeiq.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "interview_questions")
public class InterviewQuestion {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "analysis_id", nullable = false)
    private Analysis analysis;

    @Lob
    @Column(name = "question", columnDefinition = "TEXT", nullable = false)
    private String question;

    @Column(name = "difficulty", nullable = false, length = 30)
    private String difficulty; // BEGINNER, INTERMEDIATE, ADVANCED

    @Column(name = "category", nullable = false, length = 50)
    private String category; // TECHNICAL, PROJECT, BEHAVIORAL

    @Lob
    @Column(name = "answer_structure", columnDefinition = "TEXT")
    private String answerStructure;

    public InterviewQuestion() {}

    public InterviewQuestion(Analysis analysis, String question, String difficulty, String category, String answerStructure) {
        this.analysis = analysis;
        this.question = question;
        this.difficulty = difficulty;
        this.category = category;
        this.answerStructure = answerStructure;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Analysis getAnalysis() { return analysis; }
    public void setAnalysis(Analysis analysis) { this.analysis = analysis; }

    public String getQuestion() { return question; }
    public void setQuestion(String question) { this.question = question; }

    public String getDifficulty() { return difficulty; }
    public void setDifficulty(String difficulty) { this.difficulty = difficulty; }

    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }

    public String getAnswerStructure() { return answerStructure; }
    public void setAnswerStructure(String answerStructure) { this.answerStructure = answerStructure; }
}
