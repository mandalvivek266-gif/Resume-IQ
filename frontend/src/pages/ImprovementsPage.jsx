import React, { useState } from 'react';
import {
  Sparkles,
  Copy,
  Check,
  ArrowRight,
  TrendingUp,
  FileText,
  AlertCircle,
  HelpCircle,
  ShieldCheck
} from 'lucide-react';

const ImprovementsPage = () => {
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const improvements = [
    {
      id: 'headline',
      title: 'Targeted Professional Headline',
      category: 'Resume Header',
      before: 'Software Engineer Student | Looking for Opportunities',
      after: 'Full Stack Java & React Engineer | Microservices, Spring Boot 3, REST APIs & High-Throughput Web Systems',
      explanation: 'Replaces generic student label with concrete tech stack keywords searched by recruitment filters.'
    },
    {
      id: 'summary',
      title: 'Professional Summary',
      category: 'Profile Overview',
      before: 'Passionate computer science graduate with good programming skills looking to work in a reputed software company to learn and grow my skills.',
      after: 'Results-oriented Full Stack Engineer with strong foundational experience developing scalable microservices in Java 17, Spring Boot, and React. Experienced in relational database optimization (MySQL) and RESTful API architecture. Eager to deliver high-availability software solutions in enterprise environments.',
      explanation: 'Focuses on demonstrable technical competencies and value delivery rather than passive desires.'
    },
    {
      id: 'exp-1',
      title: 'Work Experience Bullet Point 1',
      category: 'Experience Section',
      before: 'Worked on backend APIs using Java and helped the team make database queries faster.',
      after: 'Architected and deployed 14+ RESTful endpoints using Java 17 and Spring Boot 3, optimizing complex MySQL indexing to reduce average API response latency by 28%.',
      explanation: 'Incorporates action verbs ("Architected"), quantitative metrics ("14+ endpoints", "28% latency reduction"), and exact versions.'
    },
    {
      id: 'proj-1',
      title: 'Project Description Bullet Point',
      category: 'Projects Section',
      before: 'Made an e-commerce website with user login and products using Spring Boot and React.',
      after: 'Engineered a resilient distributed e-commerce application using Spring Boot microservices and React, implementing JWT-based authentication, Spring Security RBAC, and transactional MySQL data persistence.',
      explanation: 'Articulates technical architecture concepts (RBAC, JWT, persistence) that demonstrate deep engineering fundamentals.'
    }
  ];

  const suggestedKeywords = [
    { keyword: 'Microservices Architecture', present: false },
    { keyword: 'Spring Boot 3', present: true },
    { keyword: 'JWT Authentication', present: true },
    { keyword: 'Docker Containers', present: false },
    { keyword: 'Redis In-Memory Caching', present: false },
    { keyword: 'CI/CD Pipelines', present: false },
    { keyword: 'Relational Database Schema Design', present: true },
    { keyword: 'RESTful API Integration', present: true },
    { keyword: 'Unit Testing (JUnit / Mockito)', present: false }
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600 dark:text-brand-400 uppercase tracking-wider mb-1">
          <Sparkles className="w-4 h-4 text-brand-500" />
          <span>Actionable Polish Engine</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          AI Resume Improvement Suggestions
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Transform your draft bullet points into quantifiable, high-impact statements that pass technical recruiter scrutiny.
        </p>
      </div>

      {/* Ethical Guarantee Banner */}
      <div className="p-4 rounded-xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800/80 flex items-start gap-3 text-xs text-blue-900 dark:text-blue-200">
        <ShieldCheck className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
        <div>
          <strong>Ethical AI Guarantee:</strong> ResumeIQ never fabricates fictitious degrees, companies, or skills. All AI suggestions rewrite and enhance your <em>actual accomplishments</em> to highlight impact and clarity.
        </div>
      </div>

      {/* Keyword Enrichment Section */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-2">
          Recommended Keywords to Incorporate
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
          Integrating these industry keywords into your natural project narratives boosts relevance scores:
        </p>
        <div className="flex flex-wrap gap-2">
          {suggestedKeywords.map((kw, i) => (
            <span
              key={i}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border flex items-center gap-1.5 ${
                kw.present
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
                  : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
              }`}
            >
              <span>{kw.keyword}</span>
              {kw.present ? (
                <span className="text-[10px] text-emerald-600 font-bold">✓ (In Resume)</span>
              ) : (
                <span className="text-[10px] text-brand-600 font-bold">+ Suggest</span>
              )}
            </span>
          ))}
        </div>
      </div>

      {/* Before & After Rewrite Cards */}
      <div className="space-y-6">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
          Before vs. After Enhancements
        </h3>

        {improvements.map((item) => (
          <div
            key={item.id}
            className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card space-y-4"
          >
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
                  {item.category}
                </span>
                <h4 className="text-base font-bold text-slate-900 dark:text-white">{item.title}</h4>
              </div>
              <button
                onClick={() => handleCopy(item.id, item.after)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-brand-50 hover:text-brand-600 text-xs font-semibold transition-colors text-slate-700 dark:text-slate-300"
              >
                {copiedId === item.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Enhanced Text</span>
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Before */}
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/70 dark:border-slate-800/80">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                  Original / Draft Version
                </span>
                <p className="text-xs text-slate-600 dark:text-slate-400 italic leading-relaxed">
                  "{item.before}"
                </p>
              </div>

              {/* After */}
              <div className="p-4 rounded-xl bg-brand-50/50 dark:bg-brand-950/20 border border-brand-200 dark:border-brand-800/80">
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400 block mb-1">
                  AI Enhanced Version
                </span>
                <p className="text-xs font-medium text-slate-900 dark:text-white leading-relaxed">
                  "{item.after}"
                </p>
              </div>
            </div>

            <p className="text-[11px] text-slate-500 dark:text-slate-400 flex items-start gap-1.5">
              <span className="font-bold text-brand-600">Why this works:</span>
              <span>{item.explanation}</span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ImprovementsPage;
