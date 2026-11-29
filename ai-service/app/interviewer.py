import random
from typing import Dict, Any, List, Optional

SKILL_QUESTION_BANK = {
    "Java": [
        {
            "question": "How does the Java Memory Model manage heap and stack allocations, and how does Garbage Collection (G1/ZGC) impact low-latency applications?",
            "category": "Technical Core",
            "difficulty": "Medium-Hard",
            "expected_concepts": ["Eden / Survivor / Tenured spaces", "Stop-The-World pauses", "Object reference reachability", "Memory leaks via static references"]
        },
        {
            "question": "Explain the difference between HashMap, ConcurrentHashMap, and synchronizedMap. How does ConcurrentHashMap achieve thread safety without locking the whole map?",
            "category": "Technical Core",
            "difficulty": "Medium",
            "expected_concepts": ["Segment locking vs CAS operations in Java 8+", "Node-level locking", "Volatile reads", "Hash collision handling via red-black trees"]
        }
    ],
    "Spring Boot": [
        {
            "question": "Explain the Spring Bean lifecycle and how @Transactional propagation works behind the scenes with Spring AOP proxies.",
            "category": "Framework & Architecture",
            "difficulty": "Medium",
            "expected_concepts": ["Dynamic Proxies / CGLIB", "Self-invocation caveat", "Propagation types (REQUIRED, REQUIRES_NEW)", "RollbackOn conditions"]
        },
        {
            "question": "How do you implement stateless JWT authentication in Spring Security 6 using custom OncePerRequestFilter and SecurityFilterChain?",
            "category": "Security & Architecture",
            "difficulty": "Medium",
            "expected_concepts": ["SecurityFilterChain bean", "JwtAuthenticationFilter parsing Authorization header", "SecurityContextHolder population", "SessionCreationPolicy.STATELESS"]
        }
    ],
    "React.js": [
        {
            "question": "How does React 18 Concurrent Mode and Fiber architecture optimize rendering compared to the legacy stack reconciler?",
            "category": "Frontend Core",
            "difficulty": "Medium",
            "expected_concepts": ["Virtual DOM diffing", "Interruptible work units (Fibers)", "useTransition & useDeferredValue", "Automatic batching"]
        },
        {
            "question": "When would you choose useMemo and useCallback, and what are the performance overheads of misusing them?",
            "category": "Frontend Performance",
            "difficulty": "Medium",
            "expected_concepts": ["Referential equality for props", "Heavy computation caching", "Function recreation cost vs memory overhead of dependency array checks"]
        }
    ],
    "Python": [
        {
            "question": "Explain the Python Global Interpreter Lock (GIL) and how it affects CPU-bound vs I/O-bound concurrency. How does asyncio bypass GIL limitations?",
            "category": "Technical Core",
            "difficulty": "Medium",
            "expected_concepts": ["CPython reference counting", "Multiprocessing vs Multithreading", "Event loop cooperative multitasking", "Non-blocking socket I/O"]
        }
    ],
    "MySQL": [
        {
            "question": "How do B-Tree indexes work in MySQL InnoDB, and why can indexing every column degrade write performance?",
            "category": "Databases",
            "difficulty": "Medium",
            "expected_concepts": ["Clustered vs Secondary indexes", "Index page splits on INSERT/UPDATE", "Composite index leftmost prefix rule", "EXPLAIN execution plan analysis"]
        }
    ],
    "Docker": [
        {
            "question": "Explain multi-stage Docker builds and how they help minimize production image sizes and security vulnerabilities.",
            "category": "DevOps",
            "difficulty": "Easy-Medium",
            "expected_concepts": ["Build-time dependencies vs runtime binaries", "Layer caching efficiency", "Removing compilers and SDKs from final alpine/distroless image"]
        }
    ]
}

BEHAVIORAL_QUESTIONS = [
    {
        "question": "Describe a situation where a production bug or unexpected deployment failure occurred. How did you diagnose it, coordinate with team members, and prevent recurrence?",
        "framework": "STAR Method (Situation, Task, Action, Result)",
        "guidance": "Focus on root cause analysis, clear blameless post-mortem communication, and automated regression testing safeguards."
    },
    {
        "question": "Tell me about a time you had a technical disagreement with a teammate regarding system architecture or tool selection. How did you resolve it?",
        "framework": "STAR Method (Situation, Task, Action, Result)",
        "guidance": "Emphasize data-driven decision making, prototyping benchmark comparisons, and aligning on team business goals over personal preferences."
    },
    {
        "question": "Give an example of a challenging deadline you faced. How did you prioritize technical debt versus feature velocity?",
        "framework": "STAR Method (Situation, Task, Action, Result)",
        "guidance": "Discuss MVP scoping, stakeholder negotiation, and scheduling deliberate refactoring sprints."
    }
]

PROJECT_DEEP_DIVE_QUESTIONS = [
    {
        "question": "Walk me through the architecture of the most complex project on your resume. What was the biggest scalability bottleneck you encountered, and how did you resolve it?",
        "evaluation_points": ["System design clarity", "Database query optimization", "Caching strategies", "Tradeoff articulation"]
    },
    {
        "question": "If your application received a 50x spike in traffic tomorrow, which component would fail first, and what architectural changes would you implement?",
        "evaluation_points": ["Single points of failure", "Connection pooling", "Asynchronous messaging (Kafka/RabbitMQ)", "Horizontal vs vertical scaling"]
    }
]

def generate_interview_prep(
    resume_text: str,
    job_description: Optional[str] = None,
    skills: Optional[List[str]] = None
) -> Dict[str, Any]:
    """Generate role-tailored technical, behavioral, and project interview questions with preparation blueprints."""
    detected_skills = skills or ["Java", "Spring Boot", "React.js", "MySQL", "Docker"]
    
    technical_questions: List[Dict[str, Any]] = []
    for skill in detected_skills:
        for bank_key, q_list in SKILL_QUESTION_BANK.items():
            if bank_key.lower() in skill.lower() or skill.lower() in bank_key.lower():
                for q in q_list:
                    if q not in technical_questions:
                        technical_questions.append({
                            "skill": bank_key,
                            **q
                        })

    # Default fallback if skills matched zero bank items
    if not technical_questions:
        for k in ["Java", "Spring Boot", "React.js", "MySQL"]:
            technical_questions.extend([{"skill": k, **q} for q in SKILL_QUESTION_BANK[k]])

    return {
        "technical_questions": technical_questions[:8],
        "project_questions": PROJECT_DEEP_DIVE_QUESTIONS,
        "behavioral_questions": BEHAVIORAL_QUESTIONS,
        "star_method_guide": {
            "S": "Situation: Set the scene and provide context (Company, Project, Challenge).",
            "T": "Task: Clarify your specific responsibility in that scenario.",
            "A": "Action: Describe the exact technical steps you executed.",
            "R": "Result: Share quantifiable outcomes, lessons learned, and metrics."
        }
    }
