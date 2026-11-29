import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard,
  Upload,
  Briefcase,
  BarChart3,
  ListOrdered,
  Sparkles,
  HelpCircle,
  History,
  User,
  ShieldCheck,
  LogOut,
  ChevronRight,
  FileText
} from 'lucide-react';

const Sidebar = () => {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const navItems = [
    { to: '/dashboard', label: 'Overview', icon: LayoutDashboard },
    { to: '/upload', label: 'Upload Resume', icon: Upload },
    { to: '/jobs', label: 'Job Matching', icon: Briefcase },
    { to: '/skill-gap', label: 'Skill Gap Matrix', icon: ListOrdered },
    { to: '/improvements', label: 'AI Suggestions', icon: Sparkles },
    { to: '/interview', label: 'Interview Prep', icon: HelpCircle },
    { to: '/history', label: 'Analysis History', icon: History },
    { to: '/profile', label: 'Profile & Settings', icon: User },
  ];

  if (isAdmin) {
    navItems.push({ to: '/admin', label: 'Admin Portal', icon: ShieldCheck, badge: 'Admin' });
  }

  return (
    <aside className="w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col h-[calc(100vh-4rem)] sticky top-16 transition-colors select-none">
      {/* User profile snippet */}
      <div className="p-4 border-b border-slate-100 dark:border-slate-800/60">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-600 to-accent-600 flex items-center justify-center text-white font-semibold text-sm shadow-sm">
            {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100 truncate">
              {user?.name || 'Candidate'}
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
              {user?.email || 'user@resumeiq.ai'}
            </p>
          </div>
        </div>
      </div>

      {/* Nav List */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        <div className="px-3 pb-2 text-[10px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
          Workspace
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-all group ${
                  isActive
                    ? 'bg-brand-50 text-brand-700 dark:bg-brand-950/60 dark:text-brand-300 font-semibold'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-slate-100'
                }`
              }
            >
              <div className="flex items-center gap-3">
                <Icon className="w-4 h-4 text-slate-500 group-hover:text-brand-600 dark:group-hover:text-brand-400" />
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span className="px-1.5 py-0.5 text-[10px] font-bold rounded bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300">
                  {item.badge}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Quick Action Card in Sidebar */}
      <div className="p-3 m-3 rounded-xl bg-gradient-to-br from-brand-500/10 via-accent-500/5 to-transparent border border-brand-200/50 dark:border-brand-800/40">
        <div className="flex items-center gap-2 mb-1.5 text-xs font-semibold text-brand-900 dark:text-brand-200">
          <Sparkles className="w-3.5 h-3.5 text-brand-600 dark:text-brand-400" />
          <span>New Resume Check?</span>
        </div>
        <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed mb-2.5">
          Benchmark your resume against target roles with deep NLP matching.
        </p>
        <button
          onClick={() => navigate('/upload')}
          className="w-full py-1.5 px-3 text-xs font-semibold text-white bg-brand-600 hover:bg-brand-700 rounded-lg shadow-sm transition-colors text-center block"
        >
          Analyze Resume
        </button>
      </div>

      {/* Logout button at bottom */}
      <div className="p-3 border-t border-slate-100 dark:border-slate-800/60">
        <button
          onClick={() => {
            logout();
            navigate('/login');
          }}
          className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-slate-500 hover:text-red-600 dark:text-slate-400 dark:hover:text-red-400 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
