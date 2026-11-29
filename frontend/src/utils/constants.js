export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';
export const AI_SERVICE_URL = import.meta.env.VITE_AI_SERVICE_URL || 'http://localhost:8000/ai';

export const JOB_ROLE_TEMPLATES = [
  {
    id: 'full-stack',
    title: 'Full Stack Developer',
    category: 'Engineering',
    description: `We are looking for an experienced Full Stack Developer to build robust, scalable web applications.
Responsibilities:
- Design, build, and deploy full-stack web applications using React.js and modern Java / Spring Boot.
- Develop clean RESTful APIs and integrate third-party services.
- Architect relational database schemas using MySQL or PostgreSQL.
- Implement CI/CD pipelines and cloud deployment with Docker and AWS.
Required Skills:
Java, Spring Boot, React, JavaScript, TypeScript, REST APIs, MySQL, Git, Docker.
Preferred Skills:
Tailwind CSS, Kubernetes, AWS, Redis, GraphQL, Agile/Scrum.
Education & Experience:
Bachelor's degree in Computer Science or related field, 1-3 years of relevant web development experience.`
  },
  {
    id: 'java-dev',
    title: 'Java / Backend Developer',
    category: 'Backend',
    description: `Seeking a talented Backend Java Developer to join our core engineering team.
Responsibilities:
- Develop microservices using Java 17+, Spring Boot 3, and Spring Cloud.
- Design database entities with Hibernate/JPA and optimize complex MySQL queries.
- Implement security protocols using Spring Security and JWT authentication.
- Write thorough unit and integration tests using JUnit and Mockito.
Required Skills:
Java, Spring Boot, Spring Data JPA, Spring Security, Hibernate, MySQL, Maven, Microservices.
Preferred Skills:
Kafka, Redis, Docker, Linux, CI/CD, Multithreading.
Education:
B.Tech/B.E in Computer Science or equivalent.`
  },
  {
    id: 'frontend-dev',
    title: 'Frontend React Developer',
    category: 'Frontend',
    description: `Looking for a creative and detail-oriented Frontend Developer.
Responsibilities:
- Translate Figma designs into responsive, accessible web interfaces using React and Vite.
- Optimize web applications for maximum speed and scalability.
- Collaborate with backend engineers to integrate RESTful endpoints.
- Maintain high code quality with modern component architectures and state management.
Required Skills:
JavaScript, React.js, HTML5, CSS3, Tailwind CSS, Responsive Design, Git.
Preferred Skills:
Next.js, TypeScript, Redux Toolkit, Webpack/Vite, UI/UX prototyping.`
  },
  {
    id: 'ai-ml-eng',
    title: 'AI / ML Engineer',
    category: 'AI / Data',
    description: `Exciting opportunity for an AI/ML Engineer to build intelligent data and NLP solutions.
Responsibilities:
- Build and deploy Machine Learning models using Python, scikit-learn, and PyTorch.
- Implement NLP pipelines: tokenization, TF-IDF, vector embeddings, and LLM orchestration.
- Create high-performance REST APIs with FastAPI and Docker.
- Evaluate models using precision, recall, and cosine similarity metrics.
Required Skills:
Python, FastAPI, Machine Learning, NLP, scikit-learn, TF-IDF, Data Preprocessing, PyTorch/TensorFlow.
Preferred Skills:
HuggingFace, LangChain, Vector Databases, AWS SageMaker, Docker.`
  },
  {
    id: 'data-analyst',
    title: 'Data Analyst',
    category: 'Analytics',
    description: `We are looking for a Data Analyst to translate raw metrics into strategic business insights.
Responsibilities:
- Extract, clean, and transform data from relational databases using SQL.
- Create automated visual dashboards using Tableau, Power BI, or Python.
- Perform exploratory data analysis and hypothesis testing.
Required Skills:
SQL, Python, Excel, Data Visualization, Statistics, Pandas, NumPy.
Preferred Skills:
Power BI, Tableau, Machine Learning basics, ETL pipelines.`
  }
];

export const SKILL_CATEGORIES = {
  LANGUAGES: 'Programming Languages',
  FRAMEWORKS: 'Frameworks & Libraries',
  DATABASES: 'Databases & Storage',
  TOOLS: 'Tools & DevOps',
  CLOUD: 'Cloud & Infrastructure',
  SOFT_SKILLS: 'Soft Skills'
};
