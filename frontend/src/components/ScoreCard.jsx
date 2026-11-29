import React from 'react';
import { Award, Info, CheckCircle2, AlertTriangle, Sparkles, TrendingUp } from 'lucide-react';

const ScoreCard = ({ score = 0, skillScore = 0, textScore = 0, detailed = true }) => {
  const getScoreColor = (val) => {
    if (val >= 80) return { text: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-950/40', border: 'border-emerald-200 dark:border-emerald-800', bar: 'bg-emerald-500' };
    if (val >= 65) return { text: 'text-brand-600 dark:text-brand-400', bg: 'bg-brand-50 dark:bg-brand-950/40', border: 'border-brand-200 dark:border-brand-800', bar: 'bg-brand-500' };
    if (val >= 45) return { text: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-50 dark:bg-amber-950/40', border: 'border-amber-200 dark:border-amber-800', bar: 'bg-amber-500' };
    return { text: 'text-rose-600 dark:text-rose-400', bg: 'bg-rose-50 dark:bg-rose-950/40', border: 'border-rose-200 dark:border-rose-800', bar: 'bg-rose-500' };
  };

  const colors = getScoreColor(score);

  return (
    <div className={`p-6 rounded-2xl border ${colors.border} ${colors.bg} shadow-card transition-all`}>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="p-1.5 rounded-lg bg-white dark:bg-slate-900 shadow-xs">
              <Award className={`w-5 h-5 ${colors.text}`} />
            </span>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              Job Compatibility Score
            </h3>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Calculated via TF-IDF, skill dictionary matching, and cosine similarity.
          </p>
        </div>

        {/* Large Score Number */}
        <div className="flex items-baseline gap-1">
          <span className={`text-5xl font-extrabold tracking-tight ${colors.text}`}>
            {Math.round(score)}
          </span>
          <span className="text-sm font-semibold text-slate-400">/ 100</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mt-4 w-full h-3 bg-slate-200/80 dark:bg-slate-800 rounded-full overflow-hidden">
        <div
          className={`h-full ${colors.bar} rounded-full transition-all duration-1000 ease-out`}
          style={{ width: `${Math.min(100, Math.max(5, score))}%` }}
        />
      </div>

      {detailed && (
        <>
          <div className="grid grid-cols-2 gap-4 mt-5 pt-4 border-t border-slate-200/60 dark:border-slate-800/60">
            <div>
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-slate-500 dark:text-slate-400 font-medium">Skill Overlap</span>
                <span className="font-bold text-slate-900 dark:text-slate-100">{Math.round(skillScore)}%</span>
              </div>
              <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-brand-500 rounded-full" style={{ width: `${skillScore}%` }} />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs mb-1">
                <span className="text-slate-500 dark:text-slate-400 font-medium">Text Similarity</span>
                <span className="font-bold text-slate-900 dark:text-slate-100">{Math.round(textScore)}%</span>
              </div>
              <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-accent-500 rounded-full" style={{ width: `${textScore}%` }} />
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-start gap-2 text-[11px] text-slate-500 dark:text-slate-400 bg-white/70 dark:bg-slate-900/60 p-2.5 rounded-lg border border-slate-200/50 dark:border-slate-800/40">
            <Info className="w-4 h-4 text-brand-500 shrink-0 mt-0.5" />
            <span>
              <strong>Ethical AI Transparency:</strong> This score represents algorithmic textual and skill relevance. It is an informational candidate readiness aid and does not simulate private employer ATS filtering algorithms.
            </span>
          </div>
        </>
      )}
    </div>
  );
};

export default ScoreCard;
