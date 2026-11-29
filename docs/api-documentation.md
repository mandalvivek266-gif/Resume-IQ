# ResumeIQ – REST API Documentation

Base URLs:
- **Spring Boot Backend**: `http://localhost:8080`
- **FastAPI AI Service**: `http://localhost:8000`
- **React Frontend**: `http://localhost:5173`

---

## Authentication Endpoints

All protected endpoints require the HTTP Header:  
`Authorization: Bearer <jwt-token>`

### 1. User Registration
`POST /api/auth/register`

**Request Body:**
```json
{
  "email": "jane.doe@example.com",
  "password": "Password123!",
  "fullName": "Jane Doe",
  "currentRole": "Software Engineer",
  "targetRole": "Senior Backend Developer",
  "yearsOfExperience": 3
}
```

**Response (200 OK):**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "type": "Bearer",
  "user": {
    "id": 3,
    "email": "jane.doe@example.com",
    "fullName": "Jane Doe",
    "role": "ROLE_USER"
  }
}
```

---

### 2. User Login
`POST /api/auth/login`

**Request Body:**
```json
{
  "email": "candidate@resumeiq.com",
  "password": "password123"
}
```

---

### 3. Current User Profile
`GET /api/auth/me`  
*Requires Authorization Header.*

---

## Resume Endpoints

### 1. Upload Resume
`POST /api/resumes/upload`  
*Content-Type: `multipart/form-data`*

**Form Parameters:**
- `file`: PDF or DOCX file (Max 10MB)

**Response (200 OK):**
```json
{
  "id": 1,
  "filename": "alex_mercer_resume.pdf",
  "fileType": "application/pdf",
  "fileSize": 104850,
  "rawText": "Alex Mercer - Software Engineer...",
  "createdAt": "2026-11-28T15:20:00"
}
```

### 2. List User Resumes
`GET /api/resumes/my`

---

## Job Description Endpoints

### 1. Create Job Description
`POST /api/jobs/create`

**Request Body:**
```json
{
  "title": "Full Stack Engineer",
  "company": "Stripe",
  "descriptionText": "Looking for a Full Stack Engineer with Java, Spring Boot, React, and AWS experience...",
  "requiredExperienceYears": 3
}
```

### 2. List User Job Descriptions
`GET /api/jobs/my`

---

## Analysis Endpoints

### 1. Run Complete Analysis
`POST /api/analyses/run`

**Request Body:**
```json
{
  "resumeId": 1,
  "jobId": 1
}
```

**Response (200 OK):**
```json
{
  "id": 1,
  "resumeId": 1,
  "jobTitle": "Full-Stack Software Engineer",
  "company": "FinTech Innovations Inc.",
  "overallScore": 78.5,
  "skillMatchScore": 83.3,
  "textSimilarityScore": 71.2,
  "structureScore": 92.0,
  "scoringMethodology": "Score calculated via 65% Skill Requirement Coverage and 35% TF-IDF textual similarity.",
  "matchedSkills": [
    { "name": "Java", "category": "Programming Languages", "status": "MATCHED", "priority": "HIGH" },
    { "name": "Spring Boot", "category": "Frameworks & Libraries", "status": "MATCHED", "priority": "HIGH" }
  ],
  "missingSkills": [
    { "name": "AWS", "category": "Cloud & Infrastructure", "status": "MISSING", "priority": "HIGH" }
  ],
  "suggestions": [
    {
      "section": "Professional Summary",
      "suggestionType": "Improvement",
      "originalText": "...",
      "suggestedText": "...",
      "reason": "..."
    }
  ],
  "interviewQuestions": [
    {
      "category": "Technical Core",
      "question": "How does Spring Security filter chain handle stateless JWT authentication?",
      "modelAnswer": "...",
      "difficulty": "Medium"
    }
  ]
}
```

### 2. List User Analyses
`GET /api/analyses/my`

### 3. Get Analysis By ID
`GET /api/analyses/{id}`

---

## AI Microservice Direct Endpoints (Port 8000)

- `GET /ai/health`: Microservice readiness & capabilities.
- `POST /ai/parse-resume`: Base64 document extraction & structural audit.
- `POST /ai/extract-skills`: Categorized skill identification from text.
- `POST /ai/match-job`: TF-IDF cosine matching & skill gap computation.
- `POST /ai/generate-suggestions`: Actionable headline, summary, and XYZ bullet improvements.
- `POST /ai/interview-questions`: STAR method behavioral & technical interview questions.
