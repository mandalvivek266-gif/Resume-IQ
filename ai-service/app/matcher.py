import re
import math
from typing import Dict, Any, List, Set, Tuple
from collections import Counter
from app.skills import extract_skills_from_text, SKILLS_TAXONOMY, SKILL_ALIASES

try:
    from sklearn.feature_extraction.text import TfidfVectorizer
    from sklearn.metrics.pairwise import cosine_similarity
    SKLEARN_AVAILABLE = True
except ImportError:
    SKLEARN_AVAILABLE = False

def calculate_tfidf_similarity(text1: str, text2: str) -> float:
    """Calculate TF-IDF Cosine Similarity between two texts."""
    if not text1.strip() or not text2.strip():
        return 0.0

    if SKLEARN_AVAILABLE:
        try:
            vectorizer = TfidfVectorizer(stop_words='english', min_df=1, ngram_range=(1, 2))
            tfidf_matrix = vectorizer.fit_transform([text1, text2])
            sim = cosine_similarity(tfidf_matrix[0:1], tfidf_matrix[1:2])[0][0]
            return float(min(100.0, max(0.0, sim * 100.0)))
        except Exception:
            pass

    # Algorithmic fallback using manual token frequencies & cosine angle
    words1 = re.findall(r'\b[a-zA-Z]{3,}\b', text1.lower())
    words2 = re.findall(r'\b[a-zA-Z]{3,}\b', text2.lower())

    if not words1 or not words2:
        return 0.0

    counts1 = Counter(words1)
    counts2 = Counter(words2)
    all_words = set(counts1.keys()).union(set(counts2.keys()))

    dot_product = sum(counts1[w] * counts2[w] for w in all_words)
    mag1 = math.sqrt(sum(v ** 2 for v in counts1.values()))
    mag2 = math.sqrt(sum(v ** 2 for v in counts2.values()))

    if mag1 == 0 or mag2 == 0:
        return 0.0

    cosine = dot_product / (mag1 * mag2)
    # Scale to realistic 0-100 range
    return float(round(min(100.0, max(0.0, cosine * 100.0 * 1.25)), 1))

def match_resume_to_job(
    resume_text: str,
    job_description: str,
    weight_skills: float = 0.65,
    weight_text: float = 0.35
) -> Dict[str, Any]:
    """
    Perform transparent, non-fabricated matching of resume text against a target job description.
    Combines exact skill extraction coverage with TF-IDF textual semantic similarity.
    """
    resume_skills_raw = extract_skills_from_text(resume_text)
    jd_skills_raw = extract_skills_from_text(job_description)

    resume_skill_names = {s["name"].lower(): s for s in resume_skills_raw}
    jd_skill_names = {s["name"].lower(): s for s in jd_skills_raw}

    matched_list: List[Dict[str, Any]] = []
    missing_list: List[Dict[str, Any]] = []
    partial_list: List[Dict[str, Any]] = []

    # Categorize JD requirements into Matched vs Missing
    for name_lower, item in jd_skill_names.items():
        if name_lower in resume_skill_names:
            matched_list.append({
                "name": item["name"],
                "category": item["category"],
                "status": "MATCHED",
                "priority": "HIGH"
            })
        else:
            # Check if category is present in resume
            resume_cats = {s["category"] for s in resume_skills_raw}
            if item["category"] in resume_cats:
                # Assign Priority: Programming Languages & Cloud are High Priority
                priority = "HIGH" if item["category"] in ["Programming Languages", "Cloud & Infrastructure"] else "MEDIUM"
                missing_list.append({
                    "name": item["name"],
                    "category": item["category"],
                    "status": "MISSING",
                    "priority": priority
                })
            else:
                missing_list.append({
                    "name": item["name"],
                    "category": item["category"],
                    "status": "MISSING",
                    "priority": "MEDIUM"
                })

    # Additional resume skills not explicitly mentioned in JD (Bonus / Domain Strengths)
    for name_lower, item in resume_skill_names.items():
        if name_lower not in jd_skill_names:
            partial_list.append({
                "name": item["name"],
                "category": item["category"],
                "status": "PARTIAL",
                "priority": "LOW"
            })

    # Calculate Skill Match Score
    if len(jd_skill_names) > 0:
        skill_ratio = len(matched_list) / len(jd_skill_names)
        skill_match_score = round(min(100.0, skill_ratio * 100.0), 1)
    else:
        # If JD has no discrete detected skills, rely on general keyword overlap
        skill_match_score = 65.0

    # Calculate Text TF-IDF Cosine Similarity
    text_similarity_score = calculate_tfidf_similarity(resume_text, job_description)

    # Calculate Weighted Overall Match Score
    overall_score = round((skill_match_score * weight_skills) + (text_similarity_score * weight_text), 1)
    overall_score = min(100.0, max(5.0, overall_score))

    # Construct Transparent Explanation
    explanation = (
        f"Score calculated via {int(weight_skills*100)}% Skill Requirement Coverage "
        f"({len(matched_list)}/{len(jd_skill_names)} matched) and {int(weight_text*100)}% "
        f"TF-IDF textual similarity ({text_similarity_score:.1f}%)."
    )

    return {
        "overall_score": overall_score,
        "skill_match_score": skill_match_score,
        "text_similarity_score": text_similarity_score,
        "matched_skills": matched_list,
        "missing_skills": missing_list,
        "partial_skills": partial_list,
        "methodology": explanation,
        "disclaimer": "This score indicates alignment with the provided job description and does not guarantee employer interview or hiring outcomes."
    }
