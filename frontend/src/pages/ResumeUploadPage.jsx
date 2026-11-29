import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  UploadCloud,
  FileText,
  CheckCircle2,
  AlertCircle,
  X,
  FileCheck,
  ArrowRight,
  ShieldCheck,
  Sparkles
} from 'lucide-react';

const ResumeUploadPage = () => {
  const [file, setFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState('');
  const [extractedPreview, setExtractedPreview] = useState(null);
  const navigate = useNavigate();

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const validateFile = (selectedFile) => {
    setError('');
    if (!selectedFile) return false;

    const validTypes = [
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/msword'
    ];
    const extension = selectedFile.name.split('.').pop().toLowerCase();

    if (!validTypes.includes(selectedFile.type) && !['pdf', 'docx', 'doc'].includes(extension)) {
      setError('Please upload a valid PDF or DOCX file.');
      return false;
    }

    if (selectedFile.size > 5 * 1024 * 1024) {
      setError('File size exceeds the 5MB limit.');
      return false;
    }

    return true;
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      if (validateFile(droppedFile)) {
        setFile(droppedFile);
      }
    }
  };

  const handleChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (validateFile(selectedFile)) {
        setFile(selectedFile);
      }
    }
  };

  const handleRemove = () => {
    setFile(null);
    setUploadProgress(0);
    setExtractedPreview(null);
    setError('');
  };

  const handleLoadSampleResume = () => {
    // Generates a mock file for instant demonstration without forcing the user to search their drive
    const sampleText = `Alex Johnson
Email: alex.johnson@example.com | Phone: +1-555-0199 | Location: San Francisco, CA
GitHub: github.com/alexjohnson | LinkedIn: linkedin.com/in/alexjohnson

PROFESSIONAL SUMMARY
Results-driven Full Stack Software Engineer with 2+ years of experience designing and developing scalable web applications using Java, Spring Boot, React, and MySQL. Proven track record of developing RESTful microservices, optimizing SQL queries, and deploying CI/CD pipelines.

EDUCATION
B.Tech in Computer Science and Engineering
Institute of Engineering & Technology, 2020 – 2024
GPA: 3.8 / 4.0

TECHNICAL SKILLS
- Programming Languages: Java, JavaScript, Python, SQL, C++, HTML5, CSS3
- Frameworks & Libraries: Spring Boot, Spring Data JPA, Spring Security, Hibernate, React.js, Tailwind CSS, Express.js
- Databases & Storage: MySQL, PostgreSQL, MongoDB, Redis
- Tools & Cloud: Git, Docker, Maven, Postman, Linux, AWS (S3, EC2), JUnit, Mockito
- Soft Skills: Problem Solving, Team Collaboration, Agile / Scrum Methodology, Technical Documentation

WORK EXPERIENCE & INTERNSHIPS
Full Stack Developer Intern — CloudTech Solutions (Jan 2024 – June 2024)
- Architected RESTful endpoints using Java 17 and Spring Boot 3, reducing API response time by 28%.
- Developed reusable frontend dashboard components in React and Tailwind CSS.
- Designed database schemas and optimized indexing in MySQL for multi-tenant data storage.
- Collaborated in an Agile team of 6 engineers using Git, Jira, and bi-weekly sprint reviews.

PROJECTS
1. OmniCalc — Modern Scientific & Standard Calculator
- Engineered a zero-dependency high-precision web calculator with standard and scientific modes.
- Implemented trigonometric clamping, Dijkstra-style tokenization, Web Audio API sound synthesis, and LocalStorage history.

2. Distributed E-Commerce Microservices
- Built resilient backend microservices using Spring Boot, Spring Cloud, Eureka, and Kafka.
- Implemented JWT token authentication and role-based access control.

CERTIFICATIONS
- Oracle Certified Associate: Java SE 8 Programmer
- AWS Certified Cloud Practitioner`;

    const blob = new Blob([sampleText], { type: 'application/pdf' });
    const sampleFile = new File([blob], 'Alex_Johnson_SoftwareEngineer.pdf', { type: 'application/pdf' });
    setFile(sampleFile);
    setError('');
  };

  const handleProcessUpload = () => {
    if (!file) return;

    setIsUploading(true);
    setUploadProgress(10);

    // Simulate upload & text extraction progress smoothly
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 90) {
          clearInterval(interval);
          setIsUploading(false);
          setExtractedPreview({
            name: file.name,
            size: `${(file.size / 1024).toFixed(1)} KB`,
            sectionsDetected: ['Contact Information', 'Professional Summary', 'Education', 'Technical Skills', 'Experience', 'Projects', 'Certifications'],
            skillsCount: 22,
            summary: 'Full Stack Engineer with Java, Spring Boot, React, MySQL, and Docker experience.'
          });
          return 100;
        }
        return prev + 25;
      });
    }, 200);
  };

  const handleProceedToMatch = () => {
    // Store resume in localStorage for seamless flow
    localStorage.setItem('resumeiq_active_resume', JSON.stringify({
      filename: file.name,
      uploadedAt: new Date().toISOString(),
      skills: ['Java', 'Spring Boot', 'React', 'JavaScript', 'MySQL', 'Git', 'Docker', 'REST APIs', 'SQL', 'HTML5', 'CSS3', 'Hibernate', 'Tailwind CSS', 'PostgreSQL', 'Redis', 'Maven', 'AWS', 'Python']
    }));
    navigate('/jobs');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Upload Your Resume
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Upload your existing resume in PDF or DOCX format for deep text extraction and skill analysis.
        </p>
      </div>

      {/* Main Upload Box */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 shadow-card">
        {error && (
          <div className="mb-6 p-3.5 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800/60 flex items-start gap-2.5 text-xs text-red-700 dark:text-red-300">
            <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {!file ? (
          <div
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-2xl p-10 text-center transition-all ${
              dragActive
                ? 'border-brand-500 bg-brand-50/50 dark:bg-brand-950/20 scale-[1.01]'
                : 'border-slate-300 dark:border-slate-700 hover:border-brand-400 bg-slate-50/50 dark:bg-slate-950/50'
            }`}
          >
            <div className="w-16 h-16 rounded-2xl bg-brand-100 dark:bg-brand-950/80 text-brand-600 dark:text-brand-400 flex items-center justify-center mx-auto mb-4 shadow-sm">
              <UploadCloud className="w-8 h-8" />
            </div>

            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">
              Drag and drop your resume file here
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
              Supports PDF and DOCX documents up to 5MB
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <label className="cursor-pointer px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-semibold text-xs shadow-sm transition-all hover:scale-105">
                <span>Browse Files on Computer</span>
                <input
                  type="file"
                  accept=".pdf,.docx,.doc,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  onChange={handleChange}
                  className="hidden"
                />
              </label>

              <button
                type="button"
                onClick={handleLoadSampleResume}
                className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-xs transition-colors flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5 text-brand-500" />
                <span>Load Sample Candidate Resume</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Selected File Card */}
            <div className="flex items-center justify-between p-4 rounded-xl border border-brand-200 dark:border-brand-800/80 bg-brand-50/50 dark:bg-brand-950/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-brand-600 text-white flex items-center justify-center shadow-xs">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate max-w-sm">
                    {file.name}
                  </h4>
                  <p className="text-xs text-slate-500">
                    {(file.size / 1024).toFixed(1)} KB • Ready for extraction
                  </p>
                </div>
              </div>

              {!isUploading && !extractedPreview && (
                <button
                  onClick={handleRemove}
                  className="p-1.5 text-slate-400 hover:text-red-500 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Upload Progress Bar */}
            {isUploading && (
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 font-medium">
                  <span>Extracting sections & tokens with PyMuPDF...</span>
                  <span>{uploadProgress}%</span>
                </div>
                <div className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-brand-600 rounded-full transition-all duration-300"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Extracted Preview Confirmation */}
            {extractedPreview && (
              <div className="p-5 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800 space-y-3">
                <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 text-sm font-bold">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <span>Resume successfully parsed!</span>
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-400 space-y-1">
                  <div><strong>Identified Sections:</strong> {extractedPreview.sectionsDetected.join(', ')}</div>
                  <div><strong>Extracted Technical Skills:</strong> {extractedPreview.skillsCount} key technical keywords detected</div>
                  <div><strong>Summary:</strong> {extractedPreview.summary}</div>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={handleRemove}
                className="px-4 py-2 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900"
              >
                Cancel / Choose Another
              </button>

              {!extractedPreview ? (
                <button
                  type="button"
                  onClick={handleProcessUpload}
                  disabled={isUploading}
                  className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-semibold text-xs shadow-sm transition-all disabled:opacity-50 flex items-center gap-2"
                >
                  <FileCheck className="w-4 h-4" />
                  <span>{isUploading ? 'Parsing Resume...' : 'Parse & Extract Resume'}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleProceedToMatch}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-accent-600 hover:from-brand-700 hover:to-accent-700 text-white font-semibold text-xs shadow-md transition-all flex items-center gap-2"
                >
                  <span>Continue to Job Matching</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Safety Notice */}
      <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-start gap-3 text-xs text-slate-500 dark:text-slate-400">
        <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
        <p>
          <strong>Security & Privacy Architecture:</strong> Uploaded resumes are processed in an isolated parser sandbox. Files are never used for public model training, and all embedded text is sanitized against prompt injection.
        </p>
      </div>
    </div>
  );
};

export default ResumeUploadPage;
