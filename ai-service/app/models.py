from pydantic import BaseModel, Field
from typing import List, Dict, Optional, Any

class ResumeParseRequest(BaseModel):
    filename: str
    content_base64: Optional[str] = None
    raw_text: Optional[str] = None

class SkillExtractionRequest(BaseModel):
    text: str

class JobMatchRequest(BaseModel):
    resume_text: str
    job_description: str
    weight_skills: Optional[float] = 0.65
    weight_text: Optional[float] = 0.35

class SuggestionRequest(BaseModel):
    resume_text: str
    job_description: Optional[str] = None
    matched_skills: Optional[List[str]] = []
    missing_skills: Optional[List[str]] = []

class InterviewQuestionRequest(BaseModel):
    resume_text: str
    job_description: Optional[str] = None
    skills: Optional[List[str]] = []

class SkillItem(BaseModel):
    name: str
    category: str
    status: str = "MATCHED" # MATCHED, MISSING, PARTIAL
    priority: Optional[str] = ""

class JobMatchResponse(BaseModel):
    overall_score: float
    skill_match_score: float
    text_similarity_score: float
    matched_skills: List[SkillItem]
    missing_skills: List[SkillItem]
    partial_skills: List[SkillItem]
    methodology: str = "TF-IDF vectorization (35%) + Skill Coverage ratio (65%)"
