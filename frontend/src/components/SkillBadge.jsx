import React from 'react';
import { CheckCircle2, XCircle, AlertCircle, Sparkles } from 'lucide-react';

const SkillBadge = ({ name, status = 'matched', priority, category, onLearnMore }) => {
  const getStyles = () => {
    switch (status) {
      case 'matched':
        return {
          bg: 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
          icon: <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />,
          label: 'Matched'
        };
      case 'missing':
        return {
          bg: 'bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800',
          icon: <XCircle className="w-3.5 h-3.5 text-rose-500" />,
          label: 'Missing'
        };
      case 'partial':
      default:
        return {
          bg: 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800',
          icon: <AlertCircle className="w-3.5 h-3.5 text-amber-500" />,
          label: 'Partial'
        };
    }
  };

  const style = getStyles();

  return (
    <div
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border ${style.bg} transition-transform hover:scale-[1.02] shadow-xs`}
    >
      {style.icon}
      <span className="font-semibold">{name}</span>

      {priority && (
        <span
          className={`ml-1 px-1.5 py-0.2 rounded text-[9px] uppercase font-bold tracking-wider ${
            priority === 'HIGH'
              ? 'bg-rose-200 text-rose-800 dark:bg-rose-900 dark:text-rose-200'
              : priority === 'MEDIUM'
              ? 'bg-amber-200 text-amber-800 dark:bg-amber-900 dark:text-amber-200'
              : 'bg-slate-200 text-slate-800 dark:bg-slate-800 dark:text-slate-200'
          }`}
        >
          {priority}
        </span>
      )}

      {category && (
        <span className="text-[10px] opacity-75 font-normal ml-0.5">
          • {category}
        </span>
      )}
    </div>
  );
};

export default SkillBadge;
