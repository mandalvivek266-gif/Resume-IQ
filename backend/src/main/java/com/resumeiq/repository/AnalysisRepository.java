package com.resumeiq.repository;

import com.resumeiq.entity.Analysis;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface AnalysisRepository extends JpaRepository<Analysis, Long> {
    List<Analysis> findByUserIdOrderByAnalysisDateDesc(Long userId);
    Optional<Analysis> findByIdAndUserId(Long id, Long userId);
    long countByUserId(Long userId);
}
