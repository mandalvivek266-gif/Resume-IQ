import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import ScoreCard from '../components/ScoreCard';
import SkillBadge from '../components/SkillBadge';
import {
  FileText,
  Briefcase,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Sparkles,
  ArrowRight,
  Download,
  Printer,
  ChevronRight,
  Share2,
  ShieldCheck,
  Target,
  ListOrdered,
  HelpCircle,
  BookOpen
} from 'lucide-react';

const AnalysisResultsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Retrieve saved active analysis or construct comprehensive realistic benchmark
  const [analysis, setAnalysis] = useState(() => {
    const job = localStorage.getItem('resumeiq_target_job');
    const parsedJob = job ? JSON.parse(job) : null;

    return {
      id: id || 'latest',
      jobTitle: parsedJob?.title || 'Full Stack Java & React Developer',
      company: parsedJob?.company || 'CloudScale Technologies',
      score: 84,
      skillScore: 88,
      textScore: 78,
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' }),
      matchedSkills: [
        { name: 'Java', category: 'Programming Languages', status: 'matched' },
        { name: 'Spring Boot', category: 'Frameworks', status: 'matched' },
        { name: 'React.js', category: 'Frameworks', status: 'matched' },
        { name: 'JavaScript', category: 'Programming Languages', status: 'matched' },
        { name: 'MySQL', category: 'Databases', status: 'matched' },
        { name: 'REST APIs', category: 'Architecture', status: 'matched' },
        { name: 'Git', category: 'Tools', status: 'matched' },
        { name: 'SQL', category: 'Databases', status: 'matched' },
        { name: 'HTML5 & CSS3', category: 'Frontend', status: 'matched' },
        { name: 'Hibernate / JPA', category: 'Frameworks', status: 'matched' },
        { name: 'Tailwind CSS', category: 'Frontend', status: 'matched' },
        { name: 'Maven', category: 'Tools', status: 'matched' },
      ],
      missingSkills: [
        { name: 'Docker Containerization', category: 'Tools & DevOps', status: 'missing', priority: 'HIGH' },
        { name: 'Redis Caching', category: 'Databases & Storage', status: 'missing', priority: 'HIGH' },
        { name: 'AWS Cloud (S3/EC2)', category: 'Cloud Infrastructure', status: 'missing', priority: 'MEDIUM' },
        { name: 'Kubernetes Orchestration', category: 'Cloud & Infrastructure', status: 'missing', priority: 'LOW' }
      ],
      partialSkills: [
        { name: 'Unit Testing (JUnit / Mockito)', category: 'Testing', status: 'partial' },
        { name: 'CI/CD Pipelines (GitHub Actions)', category: 'DevOps', status: 'partial' }
      ],
      structureAudit: [
        { section: 'Personal Contact Info', status: 'PRESENT', feedback: 'Complete phone, email, GitHub, LinkedIn' },
        { section: 'Professional Summary', status: 'PRESENT', feedback: 'Clear impact statement highlighting full-stack stack' },
        { section: 'Technical Skills Matrix', status: 'PRESENT', feedback: 'Properly categorized by languages, frameworks, DBs' },
        { section: 'Education Details', status: 'PRESENT', feedback: 'Degree, institution, graduation year, and GPA' },
        { section: 'Work Experience / Internships', status: 'PRESENT', feedback: 'Contains action verbs and quantified impact metrics' },
        { section: 'Projects', status: 'PRESENT', feedback: '2 technical projects with architecture details' },
        { section: 'Certifications', status: 'PRESENT', feedback: 'Oracle Java & AWS Cloud certifications listed' }
      ],
      topKeywords: [
        { word: 'Java', count: 6, relevance: 'High' },
        { word: 'Spring Boot', count: 5, relevance: 'High' },
        { word: 'React', count: 4, relevance: 'High' },
        { word: 'RESTful', count: 3, relevance: 'Medium' },
        { word: 'Microservices', count: 3, relevance: 'Medium' }
      ]
    };
  });

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8 animate-fade-in print:p-0">
      {/* Top Banner / Actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600 dark:text-brand-400 uppercase tracking-wider mb-1">
            <span>Evaluation Report ID: #{analysis.id}</span>
            <span>•</span>
            <span>{analysis.date}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Resume Analysis & Compatibility Breakdown
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Targeting: <strong className="text-slate-800 dark:text-slate-200">{analysis.jobTitle}</strong> at{' '}
            <span className="text-slate-700 dark:text-slate-300 font-medium">{analysis.company}</span>
          </p>
        </div>

        <div className="flex items-center gap-2.5 print:hidden">
          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold transition-colors"
          >
            <Printer className="w-4 h-4" />
            <span>Print Report</span>
          </button>
          <Link
            to="/skill-gap"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold shadow-sm transition-all"
          >
            <span>Skill Gap Analysis</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Main Score & Top-level Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ScoreCard
            score={analysis.score}
            skillScore={analysis.skillScore}
            textScore={analysis.textScore}
            detailed={true}
          />
        </div>

        {/* Quick Highlights Card */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              Recruiter Perspective
            </h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-600 dark:text-slate-400">Matched Core Skills</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">{analysis.matchedSkills.length}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-600 dark:text-slate-400">High-Priority Missing</span>
                <span className="font-bold text-rose-600 dark:text-rose-400">
                  {analysis.missingSkills.filter((s) => s.priority === 'HIGH').length}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-600 dark:text-slate-400">Resume Structure Quality</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">100% (7/7 Sections)</span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
            <Link
              to="/improvements"
              className="w-full py-2 px-3 rounded-xl bg-brand-50 hover:bg-brand-100 dark:bg-brand-950/60 dark:hover:bg-brand-950 text-brand-700 dark:text-brand-300 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Review AI Suggested Bullet Points</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Skills Matrix (Matched vs Missing) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Matched Skills */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                Matched Skills ({analysis.matchedSkills.length})
              </h3>
            </div>
            <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded-full">
              Strong Alignment
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {analysis.matchedSkills.map((skill, idx) => (
              <SkillBadge key={idx} name={skill.name} status="matched" category={skill.category} />
            ))}
          </div>
        </div>

        {/* Missing Skills */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <XCircle className="w-5 h-5 text-rose-500" />
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                Missing Skills ({analysis.missingSkills.length})
              </h3>
            </div>
            <span className="text-xs font-medium text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950 px-2 py-0.5 rounded-full">
              Target for Upskilling
            </span>
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {analysis.missingSkills.map((skill, idx) => (
              <SkillBadge
                key={idx}
                name={skill.name}
                status="missing"
                priority={skill.priority}
                category={skill.category}
              />
            ))}
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
            <Link
              to="/skill-gap"
              className="text-xs font-semibold text-brand-600 dark:text-brand-400 hover:underline flex items-center gap-1"
            >
              <span>Explore recommended projects & learning paths</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Structure Audit & Sections */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-4">
          Resume Structure & Completeness Audit
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {analysis.structureAudit.map((sec, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40"
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-bold text-slate-900 dark:text-white">{sec.section}</span>
                <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                  {sec.status}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                {sec.feedback}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Next Step Nav Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 print:hidden">
        <Link
          to="/skill-gap"
          className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-brand-500 shadow-sm transition-all group"
        >
          <ListOrdered className="w-6 h-6 text-brand-600 mb-2 group-hover:scale-110 transition-transform" />
          <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
            Skill Gap Matrix
          </h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            Prioritized breakdown by category with suggested project ideas.
          </p>
        </Link>

        <Link
          to="/improvements"
          className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-brand-500 shadow-sm transition-all group"
        >
          <Sparkles className="w-6 h-6 text-accent-600 mb-2 group-hover:scale-110 transition-transform" />
          <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
            AI Resume Improvement
          </h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            Before-and-after rewrite examples for headlines, summaries & bullet points.
          </p>
        </Link>

        <Link
          to="/interview"
          className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-brand-500 shadow-sm transition-all group"
        >
          <HelpCircle className="w-6 h-6 text-emerald-600 mb-2 group-hover:scale-110 transition-transform" />
          <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
            AI Interview Preparation
          </h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            Technical and behavioral questions mapped directly to your resume skills.
          </p>
        </Link>
      </div>
    </div>
  );
};

export default AnalysisResultsPage;
