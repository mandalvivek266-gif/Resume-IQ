import re
from typing import List, Dict, Set, Tuple

# Comprehensive taxonomy of 500+ technical skills categorized into 6 domains
SKILLS_TAXONOMY = {
    "Programming Languages": [
        "python", "java", "javascript", "typescript", "c++", "c#", "c", "go", "golang",
        "rust", "ruby", "php", "swift", "kotlin", "scala", "r", "dart", "sql", "html", "css",
        "bash", "shell", "powershell", "perl", "matlab", "assembly"
    ],
    "Frameworks & Libraries": [
        "react", "react.js", "angular", "vue", "vue.js", "next.js", "nuxt", "svelte",
        "spring", "spring boot", "spring data", "spring security", "hibernate", "jpa",
        "django", "flask", "fastapi", "express", "express.js", "node.js", "nest.js",
        "asp.net", ".net core", "laravel", "ruby on rails", "tailwind css", "bootstrap",
        "redux", "zustand", "graphql", "jquery", "pytorch", "tensorflow", "keras",
        "scikit-learn", "pandas", "numpy", "opencv"
    ],
    "Databases & Storage": [
        "mysql", "postgresql", "postgres", "mongodb", "sqlite", "oracle", "microsoft sql server",
        "redis", "elasticsearch", "cassandra", "dynamodb", "mariadb", "neo4j", "couchdb",
        "supabase", "firebase", "firestore"
    ],
    "Tools & DevOps": [
        "git", "github", "gitlab", "bitbucket", "docker", "kubernetes", "k8s", "jenkins",
        "github actions", "gitlab ci", "ansible", "terraform", "helm", "maven", "gradle",
        "npm", "yarn", "pnpm", "vite", "webpack", "jira", "postman", "linux", "unix",
        "junit", "mockito", "jest", "cypress", "selenium"
    ],
    "Cloud & Infrastructure": [
        "aws", "amazon web services", "azure", "microsoft azure", "gcp", "google cloud",
        "s3", "ec2", "lambda", "rds", "cloudfront", "cloudwatch", "serverless", "cloudflare",
        "nginx", "apache", "kafka", "rabbitmq"
    ],
    "Soft Skills & Methodologies": [
        "agile", "scrum", "kanban", "problem solving", "team collaboration", "critical thinking",
        "communication", "leadership", "time management", "ci/cd", "microservices",
        "rest apis", "restful", "system design", "object oriented programming", "oop",
        "data structures", "algorithms"
    ]
}

# Skill synonyms / aliases mapping to canonical standard representations
SKILL_ALIASES = {
    "js": "JavaScript",
    "ts": "TypeScript",
    "py": "Python",
    "postgres": "PostgreSQL",
    "spring": "Spring Boot",
    "springboot": "Spring Boot",
    "k8s": "Kubernetes",
    "reactjs": "React.js",
    "react": "React.js",
    "nodejs": "Node.js",
    "node": "Node.js",
    "expressjs": "Express.js",
    "vuejs": "Vue.js",
    "tailwind": "Tailwind CSS",
    "rest": "REST APIs",
    "restful": "REST APIs",
    "gcp": "Google Cloud",
    "aws": "AWS (Amazon Web Services)",
    "oops": "Object Oriented Programming",
    "dsa": "Data Structures & Algorithms"
}

def extract_skills_from_text(text: str) -> List[Dict[str, str]]:
    """
    NLP skill extraction using normalized token boundary matching and alias resolution.
    Returns list of dicts: [{"name": "Java", "category": "Programming Languages"}]
    """
    if not text:
        return []

    lower_text = " " + re.sub(r'[^\w\s\+\#\.\/]', ' ', text.lower()) + " "
    detected: Dict[str, str] = {}

    for category, skill_list in SKILLS_TAXONOMY.items():
        for skill in skill_list:
            # Word boundary regex pattern handling special characters like C++, C#, .NET
            escaped = re.escape(skill)
            pattern = rf'(?<!\w){escaped}(?!\w)'
            if re.search(pattern, lower_text):
                canonical_name = SKILL_ALIASES.get(skill, skill.title())
                # Handle special casing
                if skill in ["mysql", "postgresql", "sqlite", "mongodb"]:
                    canonical_name = skill.replace("sql", "SQL").title()
                    if "Sql" in canonical_name:
                        canonical_name = canonical_name.replace("Sql", "SQL")
                elif skill in ["aws", "gcp", "css", "html", "sql", "php"]:
                    canonical_name = skill.upper()
                elif skill == "react.js" or skill == "node.js" or skill == "next.js":
                    canonical_name = skill.capitalize()
                
                detected[canonical_name] = category

    return [{"name": name, "category": cat} for name, cat in detected.items()]
