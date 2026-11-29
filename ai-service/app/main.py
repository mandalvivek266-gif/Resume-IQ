import time
from fastapi import FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Dict, Any, List, Optional

from app.models import (
    ResumeParseRequest,
    SkillExtractionRequest,
    JobMatchRequest,
    SuggestionRequest,
    InterviewQuestionRequest,
    JobMatchResponse
)
from app.parser import parse_resume
from app.skills import extract_skills_from_text
from app.matcher import match_resume_to_job
from app.suggester import generate_comprehensive_suggestions
from app.interviewer import generate_interview_prep

app = FastAPI(
    title="ResumeIQ - AI Resume Microservice",
    description="High-performance NLP service for resume extraction, skill matching, score calculation, and AI enhancements.",
    version="1.0.0"
)

# Enable CORS for Spring Boot backend and React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {
        "service": "ResumeIQ AI Microservice",
        "status": "healthy",
        "version": "1.0.0",
        "docs_url": "/docs"
    }

@app.get("/ai/health")
def health_check():
    return {
        "status": "UP",
        "timestamp": time.time(),
        "capabilities": ["pdf_extraction", "docx_extraction", "tfidf_matching", "skill_classification", "interview_prep"]
    }

@app.post("/ai/parse-resume")
def parse_resume_endpoint(request: ResumeParseRequest):
    """Extract clean text, section segmentation, and structural metrics from resume content."""
    try:
        result = parse_resume(
            filename=request.filename,
            content_base64=request.content_base64,
            raw_text=request.raw_text
        )
        return {
            "success": True,
            "data": result
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to parse resume: {str(e)}")

@app.post("/ai/extract-skills")
def extract_skills_endpoint(request: SkillExtractionRequest):
    """Extract and categorize technical and soft skills from arbitrary text."""
    try:
        skills = extract_skills_from_text(request.text)
        return {
            "success": True,
            "total_skills": len(skills),
            "skills": skills
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Skill extraction error: {str(e)}")

@app.post("/ai/match-job")
def match_job_endpoint(request: JobMatchRequest):
    """
    Match candidate resume text against target job description.
    Returns transparent match score, TF-IDF similarity, matched skills, and missing skills.
    """
    try:
        match_result = match_resume_to_job(
            resume_text=request.resume_text,
            job_description=request.job_description,
            weight_skills=request.weight_skills or 0.65,
            weight_text=request.weight_text or 0.35
        )
        return {
            "success": True,
            "data": match_result
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Job matching error: {str(e)}")

@app.post("/ai/analyze")
def analyze_comprehensive(request: JobMatchRequest):
    """
    Complete analysis pipeline: Parsing + Skill Extraction + Job Matching + Structural Audit.
    """
    try:
        # Extract skills
        resume_skills = extract_skills_from_text(request.resume_text)
        
        # Match against JD
        match_result = match_resume_to_job(
            resume_text=request.resume_text,
            job_description=request.job_description,
            weight_skills=request.weight_skills or 0.65,
            weight_text=request.weight_text or 0.35
        )

        matched_names = [s["name"] for s in match_result["matched_skills"]]
        missing_names = [s["name"] for s in match_result["missing_skills"]]

        # Suggestions & Interview Prep
        suggestions = generate_comprehensive_suggestions(
            resume_text=request.resume_text,
            job_description=request.job_description,
            matched_skills=matched_names,
            missing_skills=missing_names
        )

        interview_prep = generate_interview_prep(
            resume_text=request.resume_text,
            job_description=request.job_description,
            skills=matched_names + missing_names
        )

        return {
            "success": True,
            "match": match_result,
            "resume_skills": resume_skills,
            "suggestions": suggestions,
            "interview_prep": interview_prep
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Comprehensive analysis error: {str(e)}")

@app.post("/ai/generate-suggestions")
def suggestions_endpoint(request: SuggestionRequest):
    """Generate high-impact headline, summary, and bullet point enhancements."""
    try:
        suggestions = generate_comprehensive_suggestions(
            resume_text=request.resume_text,
            job_description=request.job_description,
            matched_skills=request.matched_skills,
            missing_skills=request.missing_skills
        )
        return {
            "success": True,
            "data": suggestions
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Suggestion generation error: {str(e)}")

@app.post("/ai/interview-questions")
def interview_questions_endpoint(request: InterviewQuestionRequest):
    """Generate tailored technical and behavioral questions with STAR method guidance."""
    try:
        interview_data = generate_interview_prep(
            resume_text=request.resume_text,
            job_description=request.job_description,
            skills=request.skills
        )
        return {
            "success": True,
            "data": interview_data
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Interview prep generation error: {str(e)}")
