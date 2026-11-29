package com.resumeiq.repository;

import com.resumeiq.entity.AnalysisSkill;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AnalysisSkillRepository extends JpaRepository<AnalysisSkill, Long> {
    List<AnalysisSkill> findByAnalysisId(Long analysisId);
    List<AnalysisSkill> findByAnalysisIdAndMatchStatus(Long analysisId, String matchStatus);
}
