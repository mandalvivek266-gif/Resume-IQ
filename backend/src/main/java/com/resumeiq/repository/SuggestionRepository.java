package com.resumeiq.repository;

import com.resumeiq.entity.Suggestion;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface SuggestionRepository extends JpaRepository<Suggestion, Long> {
    List<Suggestion> findByAnalysisId(Long analysisId);
    List<Suggestion> findByAnalysisIdAndSuggestionType(Long analysisId, String suggestionType);
}
