import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  Briefcase,
  Building,
  FileText,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Layers
} from 'lucide-react';
import { JOB_ROLE_TEMPLATES } from '../utils/constants';

const JobInputPage = () => {
  const [searchParams] = useSearchParams();
  const templateParam = searchParams.get('template');
  const navigate = useNavigate();

  const [jobTitle, setJobTitle] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [description, setDescription] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState('');
  const [activeResume, setActiveResume] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    // Check if an active resume was uploaded or use default
    const savedResume = localStorage.getItem('resumeiq_active_resume');
    if (savedResume) {
      setActiveResume(JSON.parse(savedResume));
    } else {
      setActiveResume({
        filename: 'Alex_Johnson_SoftwareEngineer.pdf',
        uploadedAt: 'Active Session',
        skills: ['Java', 'Spring Boot', 'React', 'JavaScript', 'MySQL', 'Git', 'Docker', 'REST APIs', 'SQL']
      });
    }

    // Apply template from query param if available
    if (templateParam) {
      const found = JOB_ROLE_TEMPLATES.find((t) => t.id === templateParam);
      if (found) {
        setJobTitle(found.title);
        setDescription(found.description);
        setSelectedTemplate(found.id);
      }
    } else {
      // Default template
      const defaultTpl = JOB_ROLE_TEMPLATES[0];
      setJobTitle(defaultTpl.title);
      setDescription(defaultTpl.description);
      setSelectedTemplate(defaultTpl.id);
    }
  }, [templateParam]);

  const handleSelectTemplate = (tpl) => {
    setSelectedTemplate(tpl.id);
    setJobTitle(tpl.title);
    setDescription(tpl.description);
  };

  const handleStartAnalysis = (e) => {
    e.preventDefault();
    setError('');

    if (!jobTitle.trim() || !description.trim()) {
      setError('Please provide both Job Title and Job Description.');
      return;
    }

    if (description.trim().length < 50) {
      setError('Please provide a reasonably detailed job description (minimum 50 characters).');
      return;
    }

    setIsAnalyzing(true);

    // Save job details in localStorage for analysis page
    const jobData = {
      title: jobTitle,
      company: companyName || 'Target Company',
      description: description,
      date: new Date().toISOString()
    };
    localStorage.setItem('resumeiq_target_job', JSON.stringify(jobData));

    // Simulate analysis delay
    setTimeout(() => {
      setIsAnalyzing(false);
      navigate('/analysis/latest');
    }, 1200);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Job Description Benchmark
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Paste a target job posting or choose an industry template to compare against your parsed resume.
        </p>
      </div>

      {/* Active Resume Indicator Banner */}
      <div className="p-4 rounded-xl bg-brand-50/70 dark:bg-brand-950/30 border border-brand-200 dark:border-brand-800/80 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-brand-600 text-white flex items-center justify-center">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-brand-700 dark:text-brand-300 font-semibold uppercase tracking-wider">
              Benchmarking Against
            </div>
            <div className="text-sm font-bold text-slate-900 dark:text-white">
              {activeResume?.filename || 'Active Candidate Resume'}
            </div>
          </div>
        </div>
        <button
          onClick={() => navigate('/upload')}
          className="text-xs font-semibold text-brand-600 dark:text-brand-400 hover:underline"
        >
          Change Resume
        </button>
      </div>

      {/* Role Templates Carousel / Pills */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-brand-500" />
            <span>Quick-Load Industry Role Template</span>
          </label>
          <span className="text-xs text-slate-400">Click any pill to autofill</span>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {JOB_ROLE_TEMPLATES.map((tpl) => (
            <button
              key={tpl.id}
              type="button"
              onClick={() => handleSelectTemplate(tpl)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border ${
                selectedTemplate === tpl.id
                  ? 'bg-brand-600 text-white border-brand-600 shadow-sm'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-brand-300'
              }`}
            >
              {tpl.title}
            </button>
          ))}
        </div>
      </div>

      {/* Job Description Input Form */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-card">
        {error && (
          <div className="mb-5 p-3 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800/60 flex items-start gap-2 text-xs text-red-700 dark:text-red-300">
            <AlertCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleStartAnalysis} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                Target Job Title *
              </label>
              <div className="relative">
                <Briefcase className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  placeholder="e.g. Senior Java Full Stack Developer"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm focus:outline-hidden focus:ring-2 focus:ring-brand-500 transition-all"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                Company Name (Optional)
              </label>
              <div className="relative">
                <Building className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="e.g. Amazon, Google, Startup"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm focus:outline-hidden focus:ring-2 focus:ring-brand-500 transition-all"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
              Complete Job Description & Requirements *
            </label>
            <textarea
              rows={10}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Paste full job description including responsibilities, required skills, preferred qualifications, and tech stack..."
              className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 text-sm focus:outline-hidden focus:ring-2 focus:ring-brand-500 font-mono transition-all leading-relaxed"
              required
            />
            <p className="text-[11px] text-slate-400 mt-1">
              Characters: {description.length} • The NLP engine scans for technical keywords, responsibilities, and tooling prerequisites.
            </p>
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end">
            <button
              type="submit"
              disabled={isAnalyzing}
              className="w-full sm:w-auto px-7 py-3 rounded-xl bg-gradient-to-r from-brand-600 to-accent-600 hover:from-brand-700 hover:to-accent-700 text-white font-semibold text-sm shadow-md shadow-brand-500/25 transition-all hover:scale-105 active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-brand-200" />
              <span>{isAnalyzing ? 'Running Vector Similarity & NLP Match...' : 'Calculate Compatibility Score'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default JobInputPage;
