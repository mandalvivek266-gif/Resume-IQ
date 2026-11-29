package com.resumeiq.repository;

import com.resumeiq.entity.InterviewQuestion;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface InterviewQuestionRepository extends JpaRepository<InterviewQuestion, Long> {
    List<InterviewQuestion> findByAnalysisId(Long analysisId);
    List<InterviewQuestion> findByAnalysisIdAndDifficulty(Long analysisId, String difficulty);
}
