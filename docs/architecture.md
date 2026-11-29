# ResumeIQ – System Architecture & Technical Design

## 1. High-Level Architectural Overview

ResumeIQ is architected as a modern, decoupled microservice platform following enterprise software engineering standards. It is partitioned into four primary layers:

1. **Client Presentation Layer (React.js SPA)**: High-performance single page application built with Vite, Tailwind CSS, Lucide icons, and Recharts. Implements client-side routing, JWT state persistence, and responsive UI with dark/light mode themes.
2. **Main Application Backend (Java 17+ / Spring Boot 3.x)**: Orchestrates business logic, user authentication (Spring Security 6 + stateless JWT), transaction boundaries, JPA database persistence, file storage, and REST APIs.
3. **AI & NLP Microservice (Python 3.11 / FastAPI)**: Specialized computing engine handling PyMuPDF/DOCX document text extraction, NLP skill classification, TF-IDF vectorization, scikit-learn cosine similarity scoring, and prompt engineering.
4. **Data Persistence Layer (MySQL 8.0+ / H2)**: Relational storage for user profiles, encrypted credentials, uploaded resume metadata, extracted text, job descriptions, analysis audit trails, and skills dictionaries.

```mermaid
graph TD
    Client["Client Browser<br/>(React 18 + Tailwind + Recharts)"]
    Gateway["Spring Boot 3 REST Backend<br/>(Port 8080)"]
    Auth["Spring Security 6<br/>(Stateless JWT Filter)"]
    DB[("MySQL Database<br/>(Port 3306)")]
    AIService["Python FastAPI AI Service<br/>(Port 8000)"]
    NLP["NLP Engine<br/>(TF-IDF + Cosine + PyMuPDF)"]

    Client -->|HTTP / REST + Bearer JWT| Gateway
    Gateway --> Auth
    Gateway -->|Spring Data JPA / Hibernate| DB
    Gateway -->|HTTP JSON RPC| AIService
    AIService --> NLP
```

---

## 2. End-to-End Analysis Workflow

The sequence diagram below illustrates the end-to-end flow when a user analyzes a resume against a target job description:

```mermaid
sequenceDiagram
    autonumber
    actor User as Job Seeker
    participant UI as React Frontend
    participant SB as Spring Boot Backend
    participant DB as MySQL Database
    participant AI as Python AI Microservice

    User->>UI: Selects Resume & Enters Job Description
    UI->>SB: POST /api/analyses/run {resumeId, jobId}
    Note over SB: Authenticates JWT token via SecurityContextHolder
    SB->>DB: Fetch Resume text & Job Description
    DB-->>SB: Return Entity Records
    SB->>AI: POST /ai/analyze {resume_text, job_description}
    Note over AI: 1. Extract & categorize skills<br/>2. Compute TF-IDF matrix<br/>3. Calculate Cosine angle<br/>4. Generate XYZ bullet upgrades<br/>5. Formulate STAR interview prep
    AI-->>SB: Return Analysis Result JSON
    SB->>DB: Persist Analysis, Skills, & Suggestions
    DB-->>SB: Saved Analysis ID
    SB-->>UI: Return HTTP 200 AnalysisResponse DTO
    UI->>User: Displays Interactive ScoreCard, Skill Gap & Suggestions
```

---

## 3. Resilience and Failover Architecture

The backend implements an **Algorithmic NLP Fallback**:
If the Python FastAPI microservice is offline, restarting, or experiencing network timeout, `AiClientService.java` automatically switches to its internal Java algorithmic NLP processor. This guarantees:
- Zero 500 server errors for end users.
- Transparent, non-fabricated scoring based on identical TF-IDF cosine principles.
- Seamless automatic reconnection when the Python service resumes.

---

## 4. Scoring Formula Specification

Scoring is transparent, reproducible, and strictly algorithmic:

$$\text{Overall Score} = (\text{Skill Match Score} \times 0.65) + (\text{TF-IDF Similarity Score} \times 0.35)$$

Where:
- **Skill Match Score** $= \frac{\text{Count of matched skills}}{\text{Total skills required by job}} \times 100$
- **TF-IDF Similarity Score** $= \cos(\vec{v}_{\text{resume}}, \vec{v}_{\text{job}}) \times 100$

> **Ethical AI Commitment**: ResumeIQ scores reflect keyword and contextual alignment against candidate-supplied job postings. They are never represented as proprietary ATS acceptance decisions or hiring guarantees.
