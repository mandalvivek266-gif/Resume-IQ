import React from 'react';
import {
  ShieldCheck,
  Users,
  FileText,
  Activity,
  Cpu,
  Server,
  AlertTriangle,
  CheckCircle,
  Database,
  Lock
} from 'lucide-react';

const AdminPage = () => {
  const stats = [
    { label: 'Registered Candidates', value: '142', change: '+12% this week', icon: Users },
    { label: 'Total Resumes Analyzed', value: '389', change: '+24% this week', icon: FileText },
    { label: 'AI Match Queries', value: '612', change: 'Avg response 0.8s', icon: Activity },
    { label: 'System Health', value: '100% Operational', change: 'All 3 services online', icon: CheckCircle },
  ];

  const registeredUsers = [
    { id: 1, name: 'Alex Johnson', email: 'alex.johnson@example.com', role: 'USER', date: '2026-11-28', status: 'Active' },
    { id: 2, name: 'Sarah Miller', email: 'sarah.m@techcorp.io', role: 'RECRUITER', date: '2026-11-26', status: 'Active' },
    { id: 3, name: 'David Chen', email: 'd.chen@university.edu', role: 'STUDENT', date: '2026-11-24', status: 'Active' },
    { id: 4, name: 'Priya Sharma', email: 'priya.s@engineer.in', role: 'USER', date: '2026-11-20', status: 'Active' },
    { id: 99, name: 'Admin Officer', email: 'admin@resumeiq.ai', role: 'ADMIN', date: '2026-11-01', status: 'SuperAdmin' }
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-600 dark:text-purple-400 uppercase tracking-wider mb-1">
          <ShieldCheck className="w-4 h-4 text-purple-500" />
          <span>Administrative Control Panel</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          System Overview & User Management
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Monitor system metrics, NLP microservice health, and candidate registrations.
        </p>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card"
            >
              <div className="flex items-center justify-between text-slate-400 mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider">{item.label}</span>
                <Icon className="w-4 h-4 text-brand-500" />
              </div>
              <div className="text-2xl font-extrabold text-slate-900 dark:text-white">{item.value}</div>
              <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium mt-1">
                {item.change}
              </p>
            </div>
          );
        })}
      </div>

      {/* Service Infrastructure Health */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-4">
          Microservices Health Matrix
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl border border-emerald-200 dark:border-emerald-800/80 bg-emerald-50/50 dark:bg-emerald-950/20">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300">Spring Boot REST API</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">Port: 8080 • Java 17+ • Healthy</div>
          </div>

          <div className="p-4 rounded-xl border border-emerald-200 dark:border-emerald-800/80 bg-emerald-50/50 dark:bg-emerald-950/20">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300">FastAPI AI Microservice</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">Port: 8000 • Python 3.11 • NLP Ready</div>
          </div>

          <div className="p-4 rounded-xl border border-emerald-200 dark:border-emerald-800/80 bg-emerald-50/50 dark:bg-emerald-950/20">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300">MySQL Database Engine</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">Port: 3306 • Relational Tables OK</div>
          </div>
        </div>
      </div>

      {/* User Management Table */}
      <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-4">
          Candidate & User Directory
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 text-slate-500 uppercase tracking-wider text-[10px]">
              <tr>
                <th className="py-3 px-4 font-semibold">User ID</th>
                <th className="py-3 px-4 font-semibold">Name & Email</th>
                <th className="py-3 px-4 font-semibold">Role</th>
                <th className="py-3 px-4 font-semibold">Registered Date</th>
                <th className="py-3 px-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {registeredUsers.map((u) => (
                <tr key={u.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40">
                  <td className="py-3.5 px-4 font-mono text-slate-400">#{u.id}</td>
                  <td className="py-3.5 px-4">
                    <div className="font-bold text-slate-900 dark:text-white">{u.name}</div>
                    <div className="text-slate-500 text-[11px]">{u.email}</div>
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        u.role === 'ADMIN'
                          ? 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300'
                          : 'bg-brand-50 text-brand-700 dark:bg-brand-950 dark:text-brand-300'
                      }`}
                    >
                      {u.role}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-slate-500">{u.date}</td>
                  <td className="py-3.5 px-4">
                    <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold text-[11px]">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      {u.status}
                    </span>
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

export default AdminPage;
