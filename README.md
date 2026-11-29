# ResumeIQ – AI Resume Analyzer

<div align="center">

![ResumeIQ Platform](https://img.shields.io/badge/ResumeIQ-Enterprise%20v1.0-6366f1?style=for-the-badge)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2.5-6db33f?style=for-the-badge&logo=springboot&logoColor=white)
![React](https://img.shields.io/badge/React-18.3-61dafb?style=for-the-badge&logo=react&logoColor=black)
![FastAPI](https://img.shields.io/badge/FastAPI-0.111-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-8.0-4479a1?style=for-the-badge&logo=mysql&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=for-the-badge&logo=tailwindcss&logoColor=white)

**An intelligent, production-ready AI platform helping candidates evaluate, optimize, and align their resumes with target job descriptions.**

[Architecture](docs/architecture.md) • [REST API Docs](docs/api-documentation.md) • [Academic Report (PDF)](docs/reports/ResumeIQ_AI_Resume_Analyzer_Project_Report.pdf) • [Viva Guide (PDF)](docs/reports/ResumeIQ_Project_Presentation_and_Viva_Guide.pdf) • [Quick Start](#quick-start-guide)

</div>

---

## 🌟 Executive Summary

**ResumeIQ** is an end-to-end full-stack web application designed for students, job seekers, and recruiters. It bridges the gap between candidates and technical job postings through transparent NLP matching, skill gap discovery, resume restructuring, and tailored technical interview preparation.

Unlike black-box ATS evaluators, ResumeIQ provides **100% transparent, mathematically grounded matching scores** powered by TF-IDF vectorization and categorized skill coverage ratios.

---

## 🚀 Key Features

### 1. Document Parsing & Structure Audit
- Supports **PDF** and **DOCX** files with drag-and-drop validation.
- Extracts education, technical skills, soft skills, project highlights, certifications, and work history.
- Computes a **Structure Health Score (0–100)** analyzing word count, section presence, and contact information.

### 2. Job Description Matching & ScoreCard
- Evaluates resumes against any target job description or pre-loaded industry templates (Full Stack, Backend, Frontend, Cloud/DevOps, AI/ML).
- Dual-metric formula: **65% Skill Requirement Coverage** + **35% TF-IDF Cosine Semantic Similarity**.
- Categorizes skills into **Matched**, **Missing**, and **Partial Strengths**.

### 3. Categorized Skill Gap Analysis & Learning Roadmaps
- Classifies skills into 6 domains:
  - *Programming Languages*
  - *Frameworks & Libraries*
  - *Databases & Storage*
  - *Tools & DevOps*
  - *Cloud & Infrastructure*
  - *Soft Skills & Methodologies*
- Assigns actionable priorities (High/Medium/Low) to missing requirements.
- Generates targeted learning roadmaps and practice project suggestions.

### 4. AI Resume Improvement Engine
- **Professional Headline Architect**: Generates targeted titles aligned with candidate competencies.
- **Before-and-After Summary Critique**: Rewrites generic objectives into high-impact value statements.
- **Google XYZ Bullet Transformation**: Turns passive duties into quantifiable achievements (*"Accomplished X by doing Y measured by Z"*).
- High-impact action verb recommendations and missing keyword integration.

### 5. AI Technical & Behavioral Interview Preparation
- Role-specific technical deep-dive questions based on the candidate's detected languages and frameworks.
- System design and project architecture tradeoff challenges.
- Behavioral scenarios structured around the **STAR method** (*Situation, Task, Action, Result*).

### 6. Enterprise Security & Administration
- **Spring Security 6** with stateless **JWT authentication**.
- BCrypt password hashing.
- Role-Based Access Control (**ROLE_USER** candidate portal, **ROLE_ADMIN** platform analytics dashboard).
- Audit trail and historical analysis export.

---

## 🏛 System Architecture

ResumeIQ is organized into a clean 4-tier decoupled microservice architecture:

```
[ React 18 + Vite + Tailwind SPA ] (Port 5173)
             │
             ▼ (REST JSON + Bearer JWT)
[ Java 17+ / Spring Boot 3 Backend ] (Port 8080)
      │                               │
      ▼ (Spring Data JPA)             ▼ (HTTP RPC)
[ MySQL Database ]             [ Python 3.11 / FastAPI AI Service ] (Port 8000)
  (Port 3306)                     (PyMuPDF, scikit-learn, TF-IDF)
```

> **Smart Failover Built-in**: If the Python microservice is offline or booting, the Spring Boot backend automatically falls back to its internal algorithmic NLP engine, ensuring 100% platform availability.

---

## 🔑 Pre-Configured Demo Accounts

For instant evaluation without registration:

| Role | Email | Password | Access Level |
| :--- | :--- | :--- | :--- |
| **Candidate** | `candidate@resumeiq.com` | `password123` | Full Resume Upload, Analysis, Gap Matrix & Interview Prep |
| **Admin** | `admin@resumeiq.com` | `password123` | Platform Health, System Metrics, User Directory & Global Audits |

*(You can also register a brand new account on the registration page)*

---

## ⚡ Quick Start Guide

### Prerequisites
- **Java 17 or higher** (Tested with Java 26)
- **Node.js 18+** & npm
- **Python 3.10+**
- **MySQL 8.0+** *(Or run with zero-config Spring H2 profile)*

---

### Step 1: Database Setup (MySQL)
Run the provided SQL scripts in MySQL Workbench or CLI:
```bash
mysql -u root -p < database/schema.sql
mysql -u root -p < database/seed.sql
```

---

### Step 2: Start the Python AI Microservice
```bash
cd ai-service
pip install -r requirements.txt
python run.py
```
*Microservice will run on `http://localhost:8000` (Swagger UI at `/docs`)*

---

### Step 3: Start the Spring Boot Backend
```bash
cd backend
mvn spring-boot:run
```
*Backend will run on `http://localhost:8080` (Connected to MySQL or in-memory fallback)*

---

### Step 4: Start the React Frontend
```bash
cd frontend
npm install
npm run dev
```
*Frontend will launch on `http://localhost:5173`*

---

## 📁 Repository Structure

```
AI-Resume-Analyzer/
├── frontend/                     # React 18 + Vite Single Page Application
│   ├── src/
│   │   ├── components/           # Navbar, Sidebar, ScoreCard, SkillBadge, etc.
│   │   ├── pages/                # 13 dedicated responsive pages
│   │   ├── context/              # AuthContext & ThemeContext
│   │   ├── services/             # Axios API client & interceptors
│   │   └── utils/                # Constants & formatters
│   ├── tailwind.config.js
│   └── package.json
│
├── backend/                      # Java 17+ Spring Boot 3 REST Application
│   ├── src/main/java/com/resumeiq/
│   │   ├── config/               # Security, CORS, DataInitializer
│   │   ├── controller/           # Auth, Resume, Job, Analysis, Admin Controllers
│   │   ├── dto/                  # Request and Response transfer objects
│   │   ├── entity/               # JPA Hibernate Entities
│   │   ├── repository/           # Spring Data JPA Repositories
│   │   ├── security/             # JWT Token Provider & Filter
│   │   └── service/              # Core business services & AI client
│   ├── src/main/resources/       # application.yml & application-h2.yml
│   └── pom.xml
│
├── ai-service/                   # Python FastAPI NLP Microservice
│   ├── app/
│   │   ├── main.py               # FastAPI application & REST endpoints
│   │   ├── parser.py             # PyMuPDF & DOCX text extraction
│   │   ├── matcher.py            # TF-IDF vectorization & Cosine similarity
│   │   ├── skills.py             # 500+ skill taxonomy & NLP extraction
│   │   ├── suggester.py          # Actionable resume rewrite engine
│   │   └── interviewer.py        # Technical & STAR interview generator
│   ├── requirements.txt
│   └── run.py
│
├── database/                     # Production SQL scripts
│   ├── schema.sql                # Complete DDL tables and indexes
│   └── seed.sql                  # Skills dictionary & demo seed data
│
├── docs/                         # Technical documentation & College Submission
│   ├── architecture.md           # Architecture diagrams & sequence workflows
│   ├── api-documentation.md      # Full REST API specification
│   └── reports/                  # Official Major Project Report & Viva Presentation Guide
│       ├── ResumeIQ_AI_Resume_Analyzer_Project_Report.pdf
│       └── ResumeIQ_Project_Presentation_and_Viva_Guide.pdf
│
└── sample-resumes/               # Sample candidate resumes for rapid testing
```

---

## 🛡️ Ethical AI & Transparency Statement

- **Score Integrity**: ResumeIQ scores reflect keyword and contextual alignment against candidate-supplied job postings. They are never represented as proprietary ATS acceptance decisions or hiring guarantees.
- **Non-Fabrication**: Resume suggestions strictly enhance real candidate skills and experiences; the system will never fabricate degrees, job history, or credentials.
- **Privacy First**: Resumes and extracted data remain private to the authenticated user.

---

## 📄 License
This project is developed for educational and portfolio demonstration under the MIT License.
