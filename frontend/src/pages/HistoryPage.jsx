import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  History,
  FileText,
  Briefcase,
  Trash2,
  ExternalLink,
  Printer,
  Search,
  Filter,
  CheckCircle2,
  Calendar
} from 'lucide-react';

const HistoryPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [analyses, setAnalyses] = useState(() => {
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
        matchedCount: 14,
        missingCount: 3,
      },
      {
        id: '2',
        jobTitle: 'Backend Microservices Engineer',
        company: 'FinTech Innovations',
        resumeName: 'Alex_Johnson_SoftwareEngineer.pdf',
        score: 76,
        date: '2026-11-25',
        matchedCount: 11,
        missingCount: 5,
      },
      {
        id: '3',
        jobTitle: 'AI / Data Platform Engineer',
        company: 'NexusAI Labs',
        resumeName: 'Alex_Johnson_CV_v2.docx',
        score: 68,
        date: '2026-11-22',
        matchedCount: 9,
        missingCount: 7,
      },
      {
        id: '4',
        jobTitle: 'Senior Full Stack Lead',
        company: 'Enterprise Systems Global',
        resumeName: 'Alex_Johnson_SoftwareEngineer.pdf',
        score: 82,
        date: '2026-11-18',
        matchedCount: 13,
        missingCount: 4,
      }
    ];
  });

  const handleDelete = (id) => {
    const updated = analyses.filter((a) => a.id !== id);
    setAnalyses(updated);
    localStorage.setItem('resumeiq_analyses', JSON.stringify(updated));
  };

  const filtered = analyses.filter(
    (a) =>
      a.jobTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.resumeName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600 dark:text-brand-400 uppercase tracking-wider mb-1">
            <History className="w-4 h-4" />
            <span>Audit Journal & Reports</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Resume Analysis History
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            View previous job benchmarks, download reports, and track your scoring evolution.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Filter by job or resume..."
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100 focus:outline-hidden focus:ring-2 focus:ring-brand-500"
          />
        </div>
      </div>

      {/* History Table Card */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 text-slate-500 uppercase tracking-wider text-[10px]">
              <tr>
                <th className="py-3.5 px-5 font-semibold">Target Position & Company</th>
                <th className="py-3.5 px-5 font-semibold">Resume Evaluated</th>
                <th className="py-3.5 px-5 font-semibold">Compatibility Score</th>
                <th className="py-3.5 px-5 font-semibold">Skills Coverage</th>
                <th className="py-3.5 px-5 font-semibold">Analysis Date</th>
                <th className="py-3.5 px-5 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filtered.length > 0 ? (
                filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition-colors">
                    <td className="py-4 px-5">
                      <div className="font-bold text-slate-900 dark:text-white text-sm">{item.jobTitle}</div>
                      <div className="text-slate-500 text-xs">{item.company}</div>
                    </td>
                    <td className="py-4 px-5">
                      <span className="flex items-center gap-1.5 font-medium text-slate-700 dark:text-slate-300">
                        <FileText className="w-3.5 h-3.5 text-brand-500" />
                        {item.resumeName}
                      </span>
                    </td>
                    <td className="py-4 px-5">
                      <span
                        className={`inline-flex items-center px-2.5 py-1 rounded-full font-bold text-xs ${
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
                    <td className="py-4 px-5 text-slate-600 dark:text-slate-400">
                      <span className="text-emerald-600 dark:text-emerald-400 font-semibold">{item.matchedCount} matched</span> /{' '}
                      <span className="text-rose-600 dark:text-rose-400 font-semibold">{item.missingCount} missing</span>
                    </td>
                    <td className="py-4 px-5 text-slate-500 font-medium">{item.date}</td>
                    <td className="py-4 px-5 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          to={`/analysis/${item.id}`}
                          className="p-1.5 rounded-lg text-slate-600 hover:text-brand-600 hover:bg-brand-50 dark:hover:bg-slate-800 transition-colors"
                          title="Open Report"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
                          title="Delete Analysis"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-slate-400 text-xs">
                    No matching analysis records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default HistoryPage;
