import re
from typing import Dict, Any, List, Optional

ACTION_VERBS = [
    "Architected", "Engineered", "Spearheaded", "Optimized", "Implemented",
    "Streamlined", "Accelerated", "Automated", "Containerized", "Integrated",
    "Revamped", "Orchestrated", "Refactored", "Formulated", "Pioneered"
]

def generate_headline_suggestions(skills: List[str], role_hint: Optional[str] = None) -> List[str]:
    """Generate professional, targeted resume headlines."""
    top_skills = skills[:4] if skills else ["Full Stack", "Java", "React", "Cloud"]
    skills_str = " | ".join(top_skills)
    
    headlines = [
        f"Software Engineer | {skills_str} | Scalable Distributed Systems",
        f"Full-Stack Developer specializing in {', '.join(top_skills[:3])} & Cloud Architecture",
        f"Solutions Engineer & Application Developer | High-Performance Backend & Modern Web"
    ]
    if role_hint:
        headlines.insert(0, f"{role_hint} | Specializing in {skills_str}")
    return headlines

def generate_summary_improvements(summary_text: str, top_skills: List[str]) -> Dict[str, Any]:
    """Provide a structured before/after critique of the candidate's professional summary."""
    skill_mention = ", ".join(top_skills[:4]) if top_skills else "full-stack technologies and cloud platforms"
    
    before_example = (
        summary_text.strip() if len(summary_text.strip()) > 30 else
        "Hardworking computer science student looking for an entry-level software engineer job where I can use my skills and learn new technologies."
    )
    
    after_example = (
        f"Proactive Software Engineer proficient in {skill_mention}. Demonstrated track record in architecting "
        f"scalable RESTful microservices, optimizing database performance, and building responsive client applications. "
        f"Passionate about clean code principles, automated CI/CD pipelines, and delivering customer-centric digital solutions."
    )
    
    tips = [
        "Avoid generic buzzwords like 'hardworking', 'go-getter', or 'detail-oriented' without proof.",
        "Highlight your primary stack and technical specialization in the very first sentence.",
        "Quantify your experience with metrics (e.g. 'reduced latency by 35%', 'supporting 10k+ daily users').",
        "Keep the summary strictly between 3 and 4 impactful sentences."
    ]
    
    return {
        "before": before_example,
        "after": after_example,
        "critique_tips": tips
    }

def generate_bullet_point_improvements(experience_text: str, projects_text: str) -> List[Dict[str, str]]:
    """Transform passive task descriptions into Google XYZ impact statements (Accomplished X by doing Y measured by Z)."""
    transformations = [
        {
            "category": "Backend Performance",
            "weak_bullet": "Responsible for writing backend APIs in Java and connecting to MySQL database.",
            "improved_bullet": "Architected 12+ RESTful microservice endpoints using Spring Boot 3 and JPA; reduced API response latency by 38% through optimized indexed MySQL queries and Redis caching.",
            "rule_applied": "Action Verb + Technical Scope + Quantifiable Business Impact (XYZ Formula)"
        },
        {
            "category": "Frontend Responsiveness",
            "weak_bullet": "Made frontend UI screens using React and CSS.",
            "improved_bullet": "Developed 15+ responsive, accessible user-facing views in React.js and Tailwind CSS; decreased client initial bundle load time by 42% via dynamic code splitting and memoization.",
            "rule_applied": "Action Verb + Technical Specificity + Measurable Performance Metric"
        },
        {
            "category": "DevOps & Cloud Delivery",
            "weak_bullet": "Helped with deploying application on AWS cloud and fixing bugs.",
            "improved_bullet": "Containerized multi-service architecture using Docker and configured GitHub Actions CI/CD workflows for automated testing and zero-downtime deployment to AWS ECS.",
            "rule_applied": "Eliminated passive phrasing ('Helped with'); specified exact tooling (Docker, CI/CD, ECS)"
        },
        {
            "category": "Data & Authentication Security",
            "weak_bullet": "Added login system with password security.",
            "improved_bullet": "Engineered stateless JWT authentication filter with BCrypt password hashing and Spring Security RBAC; enforced zero-trust authorization across all private endpoints.",
            "rule_applied": "Replaced vague description with precise security industry terminology"
        }
    ]
    return transformations

def generate_comprehensive_suggestions(
    resume_text: str,
    job_description: Optional[str] = None,
    matched_skills: Optional[List[str]] = None,
    missing_skills: Optional[List[str]] = None
) -> Dict[str, Any]:
    """Generate end-to-end actionable recommendations without fabricating credentials."""
    matched = matched_skills or []
    missing = missing_skills or []
    
    headlines = generate_headline_suggestions(matched)
    summary_upgrade = generate_summary_improvements(resume_text[:300], matched)
    bullet_upgrades = generate_bullet_point_improvements(resume_text, "")

    # Learning Roadmap for Missing Skills
    roadmap = []
    for skill in missing[:6]:
        roadmap.append({
            "skill": skill,
            "estimated_effort": "1-2 weeks",
            "recommended_focus": f"Build a practical proof-of-concept project integrating {skill} with your existing stack.",
            "free_resources": f"Official documentation, freeCodeCamp, and interactive hands-on labs."
        })

    return {
        "headlines": headlines,
        "summary_transformation": summary_upgrade,
        "bullet_point_transformations": bullet_upgrades,
        "missing_keywords_to_weave_in": missing[:8],
        "learning_roadmap": roadmap,
        "action_verbs": ACTION_VERBS
    }
