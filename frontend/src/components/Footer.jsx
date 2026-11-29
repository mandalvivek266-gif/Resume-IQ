import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, Github, Linkedin, Twitter, Heart, Shield, Cpu, Sparkles } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Column 1: Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-600 to-accent-600 flex items-center justify-center text-white">
                <FileText className="w-4 h-4" />
              </div>
              <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                ResumeIQ
              </span>
            </Link>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
              AI-driven resume parsing, job compatibility scoring, and career intelligence designed for students, freshers, and experienced professionals.
            </p>
            <div className="flex items-center gap-3 text-slate-400">
              <span className="inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                <Cpu className="w-3 h-3 text-brand-500" />
                FastAPI + Spring Boot + React
              </span>
            </div>
          </div>

          {/* Column 2: Platform */}
          <div>
            <h5 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-3">
              Product Capabilities
            </h5>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
              <li><Link to="/upload" className="hover:text-brand-600">Resume Parser (PDF/DOCX)</Link></li>
              <li><Link to="/jobs" className="hover:text-brand-600">Job Description Matcher</Link></li>
              <li><Link to="/skill-gap" className="hover:text-brand-600">Skill Gap Matrix</Link></li>
              <li><Link to="/improvements" className="hover:text-brand-600">Actionable Suggestions</Link></li>
              <li><Link to="/interview" className="hover:text-brand-600">Interview Prep Questions</Link></li>
            </ul>
          </div>

          {/* Column 3: Tech Architecture */}
          <div>
            <h5 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-3">
              Architecture & Trust
            </h5>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
              <li className="flex items-center gap-1.5"><Shield className="w-3.5 h-3.5 text-emerald-500" /> Transparent Scoring (0-100)</li>
              <li className="flex items-center gap-1.5"><Sparkles className="w-3.5 h-3.5 text-brand-500" /> TF-IDF & Cosine Similarity</li>
              <li>Strict Data Privacy: Untrusted Document Sandbox</li>
              <li>Role-based JWT Authentication</li>
              <li>Spring Data JPA & MySQL Persistence</li>
            </ul>
          </div>

          {/* Column 4: Academic & Portfolio */}
          <div>
            <h5 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-3">
              Engineering Project
            </h5>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
              Developed as a major full-stack AI/ML software engineering project demonstrating modern microservices architecture.
            </p>
            <div className="text-[11px] text-slate-400 dark:text-slate-500">
              © {new Date().getFullYear()} ResumeIQ. All rights reserved.
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-100 dark:border-slate-800 text-center text-xs text-slate-400 dark:text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>Disclaimer: ResumeIQ match scores represent algorithmic relevance estimates and do not guarantee hiring decisions.</span>
          <span className="flex items-center gap-1">
            Engineered with <Heart className="w-3 h-3 text-red-500 fill-red-500" /> for job seekers worldwide
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
