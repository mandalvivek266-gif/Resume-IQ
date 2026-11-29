-- =====================================================================
-- ResumeIQ – AI Resume Analyzer Seed Data
-- =====================================================================

USE resumeiq_db;

-- ---------------------------------------------------------------------
-- 1. Default Demo Users (Password: password123 with BCrypt hash)
-- BCrypt hash for "password123": $2a$10$w09.155k8wZk3Zf78z9gEOm47pUvI9G2xV5/Qz944b2mC5n4XW.vW
-- ---------------------------------------------------------------------
INSERT INTO users (id, email, password, full_name, role, current_role, target_role, years_of_experience) VALUES
(1, 'candidate@resumeiq.com', '$2a$10$w09.155k8wZk3Zf78z9gEOm47pUvI9G2xV5/Qz944b2mC5n4XW.vW', 'Alex Mercer', 'ROLE_USER', 'Junior Software Engineer', 'Senior Full Stack Engineer', 2),
(2, 'admin@resumeiq.com', '$2a$10$w09.155k8wZk3Zf78z9gEOm47pUvI9G2xV5/Qz944b2mC5n4XW.vW', 'System Administrator', 'ROLE_ADMIN', 'Platform Administrator', 'Lead Architect', 8)
ON DUPLICATE KEY UPDATE full_name = VALUES(full_name);

-- ---------------------------------------------------------------------
-- 2. Skills Taxonomy Dictionary
-- ---------------------------------------------------------------------
INSERT INTO skills (name, category, aliases) VALUES
-- Programming Languages
('Java', 'Programming Languages', 'java, core java, j2se'),
('Python', 'Programming Languages', 'python, py, python3'),
('JavaScript', 'Programming Languages', 'javascript, js, es6, ecmascript'),
('TypeScript', 'Programming Languages', 'typescript, ts'),
('C++', 'Programming Languages', 'cpp, c++'),
('C#', 'Programming Languages', 'csharp, c#'),
('Go', 'Programming Languages', 'golang, go'),
('SQL', 'Programming Languages', 'sql, structured query language'),

-- Frameworks & Libraries
('Spring Boot', 'Frameworks & Libraries', 'spring, springboot, spring-boot, spring framework'),
('React.js', 'Frameworks & Libraries', 'react, reactjs, react.js'),
('Angular', 'Frameworks & Libraries', 'angular, angularjs'),
('Node.js', 'Frameworks & Libraries', 'node, nodejs, node.js'),
('Express.js', 'Frameworks & Libraries', 'express, expressjs'),
('Django', 'Frameworks & Libraries', 'django'),
('FastAPI', 'Frameworks & Libraries', 'fastapi'),
('Tailwind CSS', 'Frameworks & Libraries', 'tailwind, tailwindcss'),
('Hibernate', 'Frameworks & Libraries', 'hibernate, jpa, spring data jpa'),

-- Databases & Storage
('MySQL', 'Databases & Storage', 'mysql'),
('PostgreSQL', 'Databases & Storage', 'postgres, postgresql'),
('MongoDB', 'Databases & Storage', 'mongo, mongodb'),
('Redis', 'Databases & Storage', 'redis'),
('Elasticsearch', 'Databases & Storage', 'elastic, elasticsearch'),

-- Tools & DevOps
('Git', 'Tools & DevOps', 'git, github, gitlab'),
('Docker', 'Tools & DevOps', 'docker, containerization'),
('Kubernetes', 'Tools & DevOps', 'k8s, kubernetes'),
('Maven', 'Tools & DevOps', 'mvn, maven'),
('Jenkins', 'Tools & DevOps', 'jenkins, ci/cd'),
('Postman', 'Tools & DevOps', 'postman'),
('Linux', 'Tools & DevOps', 'linux, bash, shell'),

-- Cloud & Infrastructure
('AWS', 'Cloud & Infrastructure', 'amazon web services, aws, ec2, s3, lambda'),
('Azure', 'Cloud & Infrastructure', 'microsoft azure, azure'),
('Google Cloud', 'Cloud & Infrastructure', 'gcp, google cloud platform'),

-- Soft Skills & Methodologies
('Agile', 'Soft Skills & Methodologies', 'scrum, agile, sprint planning'),
('Microservices', 'Soft Skills & Methodologies', 'microservice architecture, distributed systems'),
('REST APIs', 'Soft Skills & Methodologies', 'restful apis, rest web services'),
('System Design', 'Soft Skills & Methodologies', 'high-level design, architectural design')
ON DUPLICATE KEY UPDATE category = VALUES(category);

-- ---------------------------------------------------------------------
-- 3. Initial Sample Resumes & Jobs
-- ---------------------------------------------------------------------
INSERT INTO resumes (id, user_id, filename, file_type, file_size, storage_path, raw_text, parsed_sections) VALUES
(1, 1, 'alex_mercer_resume.pdf', 'application/pdf', 104850, 'uploads/resumes/sample_alex.pdf',
 'Alex Mercer - Software Engineer. Experienced in Java, Spring Boot, React.js, MySQL, REST APIs, Git, and Docker. Built scalable web applications with responsive user interfaces and microservices.',
 '{"summary": "Software Engineer with 2 years of experience in Java and Spring Boot.", "skills": "Java, Spring Boot, React.js, MySQL, Docker, Git, REST APIs"}')
ON DUPLICATE KEY UPDATE filename = VALUES(filename);

INSERT INTO job_descriptions (id, user_id, title, company, description_text, required_experience_years) VALUES
(1, 1, 'Full-Stack Software Engineer', 'FinTech Innovations Inc.',
 'We are looking for a Full-Stack Software Engineer proficient in Java, Spring Boot, React.js, MySQL, AWS, and Docker. Responsibilities include designing scalable microservices, building secure RESTful APIs, and deploying on cloud infrastructure.', 2)
ON DUPLICATE KEY UPDATE title = VALUES(title);

-- ---------------------------------------------------------------------
-- 4. Initial Baseline Analysis Record
-- ---------------------------------------------------------------------
INSERT INTO analyses (id, user_id, resume_id, job_description_id, overall_score, skill_match_score, text_similarity_score, structure_score, status, scoring_methodology) VALUES
(1, 1, 1, 1, 78.5, 83.3, 71.2, 92.0, 'COMPLETED',
 'Score calculated via 65% Skill Requirement Coverage (5/6 matched) and 35% TF-IDF textual similarity (71.2%).')
ON DUPLICATE KEY UPDATE overall_score = VALUES(overall_score);

INSERT INTO analysis_skills (analysis_id, skill_id, skill_name, category, status, priority) VALUES
(1, 1, 'Java', 'Programming Languages', 'MATCHED', 'HIGH'),
(1, 9, 'Spring Boot', 'Frameworks & Libraries', 'MATCHED', 'HIGH'),
(1, 10, 'React.js', 'Frameworks & Libraries', 'MATCHED', 'HIGH'),
(1, 18, 'MySQL', 'Databases & Storage', 'MATCHED', 'HIGH'),
(1, 24, 'Docker', 'Tools & DevOps', 'MATCHED', 'MEDIUM'),
(1, 30, 'AWS', 'Cloud & Infrastructure', 'MISSING', 'HIGH')
ON DUPLICATE KEY UPDATE status = VALUES(status);

INSERT INTO suggestions (analysis_id, section, suggestion_type, original_text, suggested_text, reason) VALUES
(1, 'Professional Summary', 'Improvement',
 'Software Engineer with 2 years of experience in Java and Spring Boot.',
 'High-impact Full-Stack Software Engineer with 2+ years designing resilient Spring Boot microservices and React.js web applications. Proven ability to optimize SQL database queries, containerize deployments via Docker, and streamline CI/CD delivery.',
 'Elevates passive phrasing into an achievement-oriented summary highlighting primary technical competencies.')
ON DUPLICATE KEY UPDATE section = VALUES(section);

INSERT INTO interview_questions (analysis_id, category, question, model_answer, difficulty) VALUES
(1, 'Technical Core',
 'How does Spring Security filter chain handle stateless JWT authentication, and how does @PreAuthorize enforce role-based access control?',
 'Spring Security intercepts HTTP requests with a custom OncePerRequestFilter before UsernamePasswordAuthenticationFilter. It parses and validates the JWT signature, extracts claims and authorities, and populates SecurityContextHolder with an Authenticated Token.',
 'Medium')
ON DUPLICATE KEY UPDATE category = VALUES(category);
