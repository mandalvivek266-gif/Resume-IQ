import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  FileText,
  Upload,
  Briefcase,
  Target,
  ArrowUpRight,
  TrendingUp,
  Sparkles,
  Award,
  AlertCircle,
  Clock,
  ChevronRight,
  PlusCircle,
  HelpCircle
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

const mockTrendData = [
  { date: 'Nov 10', score: 62 },
  { date: 'Nov 14', score: 68 },
  { date: 'Nov 18', score: 74 },
  { date: 'Nov 22', score: 71 },
  { date: 'Nov 26', score: 82 },
  { date: 'Nov 28', score: 86 },
];

const DashboardPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  // Load analyses from localStorage or mock initial state
  const [recentAnalyses, setRecentAnalyses] = useState(() => {
    const saved = localStorage.getItem('resumeiq_analyses');
    if (saved) return JSON.parse(saved);
    return [
      {
        id: '1',
        jobTitle: 'Full Stack Java & React Developer',
        company: 'CloudScale Technologies',
        resumeName: 'Alex_Johnson_SoftwareEngineer.pdf',
        score: 84,
        date: '2026-11-28',
        matchedSkillsCount: 14,
        missingSkillsCount: 3,
      },
      {
        id: '2',
        jobTitle: 'Backend Microservices Engineer',
        company: 'FinTech Innovations',
        resumeName: 'Alex_Johnson_SoftwareEngineer.pdf',
        score: 76,
        date: '2026-11-25',
        matchedSkillsCount: 11,
        missingSkillsCount: 5,
      },
      {
        id: '3',
        jobTitle: 'AI / Data Platform Engineer',
        company: 'NexusAI Labs',
        resumeName: 'Alex_Johnson_CV_v2.docx',
        score: 68,
        date: '2026-11-22',
        matchedSkillsCount: 9,
        missingSkillsCount: 7,
      }
    ];
  });

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-brand-900 via-brand-800 to-accent-900 text-white shadow-lg shadow-brand-950/20">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 text-brand-200 text-xs font-semibold mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Career Intelligence Center</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Welcome back, {user?.name || 'Candidate'}!
          </h1>
          <p className="mt-1 text-sm text-brand-100 max-w-xl">
            Track your job compatibility, benchmark target engineering roles, and prepare for interviews with NLP insights.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/upload')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-brand-900 hover:bg-slate-100 font-bold text-sm shadow-sm transition-transform hover:scale-105"
          >
            <Upload className="w-4 h-4 text-brand-600" />
            <span>Upload Resume</span>
          </button>
          <button
            onClick={() => navigate('/jobs')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-brand-700/60 hover:bg-brand-700 text-white font-semibold text-sm border border-brand-500/40 transition-colors"
          >
            <Briefcase className="w-4 h-4" />
            <span>Match Job Spec</span>
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider">Latest Match</span>
            <Award className="w-5 h-5 text-emerald-500" />
          </div>
          <div className="text-3xl font-extrabold text-slate-900 dark:text-white">
            {recentAnalyses[0]?.score || 84}%
          </div>
          <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium mt-1.5 flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>+12% vs first evaluation</span>
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider">Total Resumes</span>
            <FileText className="w-5 h-5 text-brand-500" />
          </div>
          <div className="text-3xl font-extrabold text-slate-900 dark:text-white">
            2
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-1.5">
            Active: Alex_Johnson_SoftwareEngineer.pdf
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider">Skill Gap Identified</span>
            <Target className="w-5 h-5 text-amber-500" />
          </div>
          <div className="text-3xl font-extrabold text-slate-900 dark:text-white">
            {recentAnalyses[0]?.missingSkillsCount || 3}
          </div>
          <p className="text-xs text-amber-600 dark:text-amber-400 font-medium mt-1.5">
            High priority: Docker, Redis, Kubernetes
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-3">
            <span className="text-xs font-semibold uppercase tracking-wider">Interview Readiness</span>
            <Sparkles className="w-5 h-5 text-accent-500" />
          </div>
          <div className="text-3xl font-extrabold text-slate-900 dark:text-white">
            Strong
          </div>
          <p className="text-xs text-brand-600 dark:text-brand-400 font-medium mt-1.5">
            18 technical & HR questions generated
          </p>
        </div>
      </div>

      {/* Main Grid: Trend Chart & Quick Tools */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Trend Chart (2 cols) */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Compatibility Progression
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Track how resume refinements improve alignment scores over time
              </p>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-brand-50 text-brand-700 dark:bg-brand-950 dark:text-brand-300">
              Last 30 Days
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockTrendData}>
                <defs>
                  <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" opacity={0.15} />
                <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis domain={[40, 100]} stroke="#94a3b8" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    border: '1px solid #1e293b',
                    borderRadius: '8px',
                    color: '#fff',
                    fontSize: '12px'
                  }}
                />
                <Area type="monotone" dataKey="score" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#scoreGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick Tools & Shortcuts (1 col) */}
        <div className="space-y-4">
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-4">
              AI Action Center
            </h3>
            <div className="space-y-3">
              <Link
                to="/skill-gap"
                className="flex items-center justify-between p-3 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-brand-500/50 hover:bg-brand-50/30 dark:hover:bg-brand-950/20 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                    <Target className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-brand-600">
                      View Missing Skills
                    </h5>
                    <p className="text-[11px] text-slate-500">Learning roadmaps & project ideas</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
              </Link>

              <Link
                to="/improvements"
                className="flex items-center justify-between p-3 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-brand-500/50 hover:bg-brand-50/30 dark:hover:bg-brand-950/20 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-brand-100 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 flex items-center justify-center">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-brand-600">
                      AI Resume Polish
                    </h5>
                    <p className="text-[11px] text-slate-500">Before & after bullet points</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
              </Link>

              <Link
                to="/interview"
                className="flex items-center justify-between p-3 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-brand-500/50 hover:bg-brand-50/30 dark:hover:bg-brand-950/20 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-accent-100 dark:bg-accent-950/60 text-accent-600 dark:text-accent-400 flex items-center justify-center">
                    <HelpCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-brand-600">
                      Mock Interview Q&A
                    </h5>
                    <p className="text-[11px] text-slate-500">Tailored technical & behavioral</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Analyses Table */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Recent Job Match Analyses
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Access full match breakdowns and reports
            </p>
          </div>
          <Link
            to="/history"
            className="text-xs font-semibold text-brand-600 dark:text-brand-400 hover:underline flex items-center gap-1"
          >
            <span>View All History</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 dark:border-slate-800 text-slate-500 uppercase tracking-wider text-[10px]">
              <tr>
                <th className="py-3 px-4 font-semibold">Job Title & Company</th>
                <th className="py-3 px-4 font-semibold">Resume Used</th>
                <th className="py-3 px-4 font-semibold">Compatibility Score</th>
                <th className="py-3 px-4 font-semibold">Skills Match</th>
                <th className="py-3 px-4 font-semibold">Date</th>
                <th className="py-3 px-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {recentAnalyses.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="font-semibold text-slate-900 dark:text-white">{item.jobTitle}</div>
                    <div className="text-slate-500 text-[11px]">{item.company}</div>
                  </td>
                  <td className="py-3.5 px-4 font-medium text-slate-600 dark:text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5 text-brand-500" />
                      {item.resumeName}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded-full font-bold text-xs ${
                        item.score >= 80
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                          : item.score >= 65
                          ? 'bg-brand-100 text-brand-800 dark:bg-brand-950 dark:text-brand-300'
                          : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                      }`}
                    >
                      {item.score}% Match
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-slate-600 dark:text-slate-400">
                    <span className="text-emerald-600 dark:text-emerald-400 font-semibold">{item.matchedSkillsCount} matched</span> /{' '}
                    <span className="text-rose-600 dark:text-rose-400 font-semibold">{item.missingSkillsCount} missing</span>
                  </td>
                  <td className="py-3.5 px-4 text-slate-500">{item.date}</td>
                  <td className="py-3.5 px-4 text-right">
                    <Link
                      to={`/analysis/${item.id}`}
                      className="inline-flex items-center gap-1 font-semibold text-brand-600 dark:text-brand-400 hover:text-brand-700"
                    >
                      <span>View</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
