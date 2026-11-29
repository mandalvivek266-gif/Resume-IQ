import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle,
  FileText,
  Briefcase,
  Zap,
  Target,
  BarChart,
  Brain,
  HelpCircle,
  Award,
  ChevronRight,
  UploadCloud,
  FileCode,
  Users
} from 'lucide-react';
import { JOB_ROLE_TEMPLATES } from '../utils/constants';

const LandingPage = () => {
  const { isAuthenticated, demoLogin } = useAuth();
  const navigate = useNavigate();

  const handleQuickDemo = (role = 'USER') => {
    demoLogin(role);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 transition-colors">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-32">
        {/* Subtle background glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-brand-500/20 via-accent-500/20 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 dark:bg-brand-950/80 border border-brand-200 dark:border-brand-800 text-xs font-semibold text-brand-700 dark:text-brand-300 mb-8 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-brand-500" />
            <span>AI-Powered Career Intelligence & Resume Analyzer</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white max-w-4xl mx-auto leading-[1.15]">
            Your Resume.{' '}
            <span className="bg-gradient-to-r from-brand-600 via-brand-500 to-accent-600 bg-clip-text text-transparent">
              Smarter. Stronger.
            </span>{' '}
            Career Ready.
          </h1>

          {/* Subtitle */}
          <p className="mt-6 text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Upload your resume and benchmark it against real job descriptions. Uncover missing skills, calculate transparent compatibility scores, and unlock AI-tailored interview preparation.
          </p>

          {/* Action Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to={isAuthenticated ? "/upload" : "/register"}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-gradient-to-r from-brand-600 to-accent-600 hover:from-brand-700 hover:to-accent-700 text-white font-semibold text-base shadow-lg shadow-brand-500/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <UploadCloud className="w-5 h-5 text-brand-200" />
              <span>Upload Resume Now</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <button
              onClick={() => handleQuickDemo('USER')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-800 font-semibold text-base shadow-xs transition-colors"
            >
              <span>Explore Demo Dashboard</span>
            </button>
          </div>

          {/* Quick Metrics Banner */}
          <div className="mt-16 pt-8 border-t border-slate-200/60 dark:border-slate-800/60 grid grid-cols-2 md:grid-cols-4 gap-6 text-center max-w-4xl mx-auto">
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">100%</div>
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1">Transparent Scoring Formula</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">&lt; 2s</div>
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1">NLP Extraction Speed</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">500+</div>
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1">Technical Skills Taxonomy</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">Zero</div>
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1">Fabricated Information</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 bg-white dark:bg-slate-900/50 border-y border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400 mb-2">
              Deep Technical Capabilities
            </h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Everything You Need to Ace Modern Tech Recruitment
            </h3>
            <p className="mt-4 text-slate-600 dark:text-slate-400 text-sm sm:text-base">
              Engineered with real text processing, mathematical cosine similarity, and contextual skill categorization.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="p-8 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 shadow-card hover:shadow-premium transition-all group">
              <div className="w-12 h-12 rounded-xl bg-brand-100 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <FileText className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                PDF & DOCX Resume Parser
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                PyMuPDF and python-docx extract structured sections: contact, education, technical skills, internships, projects, and certifications.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-8 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 shadow-card hover:shadow-premium transition-all group">
              <div className="w-12 h-12 rounded-xl bg-accent-100 dark:bg-accent-950/60 text-accent-600 dark:text-accent-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Target className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                TF-IDF & Cosine Matching
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Mathematical vector similarity compares your resume directly with candidate job descriptions to compute verifiable 0-100 match scores.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-8 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 shadow-card hover:shadow-premium transition-all group">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <BarChart className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                Skill Gap Categorization
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Categorizes missing skills into Languages, Frameworks, Databases, Tools, Cloud, and Soft Skills with prioritized learning recommendations.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="p-8 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 shadow-card hover:shadow-premium transition-all group">
              <div className="w-12 h-12 rounded-xl bg-violet-100 dark:bg-violet-950/60 text-violet-600 dark:text-violet-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Sparkles className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                Actionable AI Suggestions
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Before-and-after bullet point enhancements that highlight measurable achievements without ever fabricating false credentials.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="p-8 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 shadow-card hover:shadow-premium transition-all group">
              <div className="w-12 h-12 rounded-xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <HelpCircle className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                Tailored Interview Preparation
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Generates technical, project-specific, and behavioral interview questions categorized by Beginner, Intermediate, and Advanced difficulty.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="p-8 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800 shadow-card hover:shadow-premium transition-all group">
              <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                Private & Secure Architecture
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Spring Security JWT, BCrypt hashing, and strict prompt sandboxing ensure uploaded resumes are treated safely as untrusted data.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400 mb-2">
              Streamlined Workflow
            </h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Three Steps to Job Compatibility Intelligence
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Step 1 */}
            <div className="flex flex-col items-center text-center p-6">
              <div className="w-14 h-14 rounded-2xl bg-brand-600 text-white font-extrabold text-xl flex items-center justify-center shadow-lg shadow-brand-500/30 mb-6">
                1
              </div>
              <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                Upload Your Resume
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Drag-and-drop your latest PDF or DOCX resume. Our parser instantly extracts text and categorizes sections.
              </p>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col items-center text-center p-6">
              <div className="w-14 h-14 rounded-2xl bg-accent-600 text-white font-extrabold text-xl flex items-center justify-center shadow-lg shadow-accent-500/30 mb-6">
                2
              </div>
              <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                Provide Target Job Spec
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Paste the job description or pick one of our pre-configured role templates for Full Stack, Java, Python, or AI/ML.
              </p>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col items-center text-center p-6">
              <div className="w-14 h-14 rounded-2xl bg-emerald-600 text-white font-extrabold text-xl flex items-center justify-center shadow-lg shadow-emerald-500/30 mb-6">
                3
              </div>
              <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                Actionable AI Insights
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Get your transparent score breakdown, skill gaps, resume improvements, and custom interview questions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Predefined Role Templates Section */}
      <section id="templates" className="py-20 bg-slate-100/70 dark:bg-slate-900/70 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400 mb-2">
              Ready-to-Use Benchmarks
            </h2>
            <h3 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Test Against Standard Industry Roles
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Select any role below to pre-fill the job description matcher in seconds.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {JOB_ROLE_TEMPLATES.map((tpl) => (
              <div
                key={tpl.id}
                className="p-6 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:border-brand-500 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
                      {tpl.category}
                    </span>
                    <span className="text-[11px] font-medium text-slate-400">Template</span>
                  </div>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                    {tpl.title}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3 mb-4 leading-relaxed">
                    {tpl.description}
                  </p>
                </div>
                <Link
                  to={`/jobs?template=${tpl.id}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600 dark:text-brand-400 hover:text-brand-700"
                >
                  <span>Match against this role</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="py-20 bg-gradient-to-r from-brand-900 via-brand-800 to-accent-900 text-white text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
            Ready to Take Your Resume to the Next Level?
          </h2>
          <p className="text-base text-brand-100 max-w-xl mx-auto mb-8">
            Join candidates preparing their resumes for campus placements and top engineering opportunities.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/register"
              className="px-8 py-3.5 rounded-xl bg-white text-brand-900 font-bold text-sm shadow-md hover:bg-slate-100 transition-transform hover:scale-105"
            >
              Get Started for Free
            </Link>
            <button
              onClick={() => handleQuickDemo('USER')}
              className="px-6 py-3.5 rounded-xl bg-brand-800/80 hover:bg-brand-800 text-white font-semibold text-sm border border-brand-700/60 transition-colors"
            >
              Try Instant Demo
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
