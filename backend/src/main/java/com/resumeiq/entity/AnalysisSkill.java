package com.resumeiq.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "analysis_skills")
public class AnalysisSkill {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "analysis_id", nullable = false)
    private Analysis analysis;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "skill_id", nullable = false)
    private Skill skill;

    @Column(name = "match_status", nullable = false, length = 20)
    private String matchStatus; // MATCHED, MISSING, PARTIAL

    @Column(name = "priority", length = 20)
    private String priority = "MEDIUM"; // HIGH, MEDIUM, LOW

    public AnalysisSkill() {}

    public AnalysisSkill(Analysis analysis, Skill skill, String matchStatus, String priority) {
        this.analysis = analysis;
        this.skill = skill;
        this.matchStatus = matchStatus;
        this.priority = priority;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Analysis getAnalysis() { return analysis; }
    public void setAnalysis(Analysis analysis) { this.analysis = analysis; }

    public Skill getSkill() { return skill; }
    public void setSkill(Skill skill) { this.skill = skill; }

    public String getMatchStatus() { return matchStatus; }
    public void setMatchStatus(String matchStatus) { this.matchStatus = matchStatus; }

    public String getPriority() { return priority; }
    public void setPriority(String priority) { this.priority = priority; }
}
