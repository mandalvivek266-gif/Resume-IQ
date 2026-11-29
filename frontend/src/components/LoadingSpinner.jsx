import React from 'react';
import { Loader2, Sparkles, Cpu, FileSearch } from 'lucide-react';

const LoadingSpinner = ({ message = 'Analyzing resume...', subtext = 'Running NLP tokenization & skill gap vectorization...' }) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center animate-fade-in">
      <div className="relative mb-5">
        <div className="w-16 h-16 rounded-2xl bg-brand-500/10 dark:bg-brand-500/20 flex items-center justify-center text-brand-600 dark:text-brand-400">
          <Cpu className="w-8 h-8 animate-pulse" />
        </div>
        <div className="absolute -top-1 -right-1">
          <Loader2 className="w-6 h-6 text-accent-500 animate-spin" />
        </div>
      </div>
      <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-1 flex items-center gap-2">
        <span>{message}</span>
        <Sparkles className="w-4 h-4 text-brand-500" />
      </h3>
      <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm leading-relaxed">
        {subtext}
      </p>
    </div>
  );
};

export default LoadingSpinner;
