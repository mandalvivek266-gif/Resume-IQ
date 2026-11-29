import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SkillBadge from '../components/SkillBadge';
import {
  ListOrdered,
  BookOpen,
  Code2,
  Database,
  Cloud,
  Wrench,
  Users2,
  Sparkles,
  ArrowRight,
  ExternalLink,
  Target
} from 'lucide-react';

const SkillGapPage = () => {
  const [filter, setFilter] = useState('ALL');

  const categories = [
    {
      title: 'Programming Languages',
      icon: <Code2 className="w-4 h-4 text-brand-500" />,
      matched: ['Java', 'JavaScript', 'Python', 'SQL'],
      missing: [
        { name: 'TypeScript', priority: 'HIGH', roadmap: 'Learn strict types, interfaces, generics', project: 'Refactor React app to TypeScript' }
      ]
    },
    {
      title: 'Frameworks & Libraries',
      icon: <Sparkles className="w-4 h-4 text-accent-500" />,
      matched: ['Spring Boot', 'React.js', 'Spring Data JPA', 'Tailwind CSS', 'Hibernate'],
      missing: [
        { name: 'Redux Toolkit / Zustand', priority: 'MEDIUM', roadmap: 'Global state slice management', project: 'E-commerce shopping cart' },
        { name: 'Spring Cloud Microservices', priority: 'HIGH', roadmap: 'Eureka discovery, Gateway, Circuit Breaker', project: 'Multi-service booking system' }
      ]
    },
    {
      title: 'Databases & Storage',
      icon: <Database className="w-4 h-4 text-emerald-500" />,
      matched: ['MySQL', 'PostgreSQL'],
      missing: [
        { name: 'Redis In-Memory Cache', priority: 'HIGH', roadmap: 'Key-value TTL, pub-sub caching layer', project: 'Cache high-frequency API responses' },
        { name: 'MongoDB NoSQL', priority: 'LOW', roadmap: 'Document store, aggregation pipeline', project: 'User activity audit logger' }
      ]
    },
    {
      title: 'DevOps & Tools',
      icon: <Wrench className="w-4 h-4 text-amber-500" />,
      matched: ['Git', 'Maven', 'Postman', 'Linux'],
      missing: [
        { name: 'Docker Containerization', priority: 'HIGH', roadmap: 'Multi-stage Dockerfile, compose networks', project: 'Containerize full-stack application' },
        { name: 'CI/CD Pipelines (GitHub Actions)', priority: 'MEDIUM', roadmap: 'Automated test & build on push', project: 'Setup GitHub Actions CI for Spring Boot' }
      ]
    },
    {
      title: 'Cloud & Infrastructure',
      icon: <Cloud className="w-4 h-4 text-blue-500" />,
      matched: [],
      missing: [
        { name: 'AWS (S3, EC2, RDS)', priority: 'HIGH', roadmap: 'Deploy Spring Boot on EC2, assets in S3', project: 'Cloud file upload storage pipeline' },
        { name: 'Kubernetes Basics', priority: 'LOW', roadmap: 'Pods, deployments, ingress services', project: 'Deploy mini cluster with Minikube' }
      ]
    },
    {
      title: 'Soft Skills & Methodologies',
      icon: <Users2 className="w-4 h-4 text-violet-500" />,
      matched: ['Agile / Scrum', 'Team Collaboration', 'Problem Solving'],
      missing: [
        { name: 'System Design Architecture', priority: 'MEDIUM', roadmap: 'High-level design, caching, load balancing', project: 'Design a scalable URL shortener' }
      ]
    }
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600 dark:text-brand-400 uppercase tracking-wider mb-1">
          <Target className="w-4 h-4" />
          <span>Strategic Competency Roadmap</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Skill Gap Analysis & Learning Recommendations
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Prioritized breakdown of missing competencies required by target job descriptions with concrete practice projects.
        </p>
      </div>

      {/* Summary Box */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-brand-900 via-brand-800 to-accent-900 text-white shadow-card flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold">Fast-Track Competency Action Plan</h3>
          <p className="text-xs text-brand-100 max-w-xl mt-1">
            Acquiring the <strong>3 High-Priority Skills</strong> below (Docker, Redis, AWS) will increase your candidate match score from <strong>84% to 94%</strong>.
          </p>
        </div>
        <Link
          to="/interview"
          className="px-4 py-2 rounded-xl bg-white text-brand-900 font-bold text-xs hover:bg-slate-100 transition-colors whitespace-nowrap"
        >
          Practice Interview Questions
        </Link>
      </div>

      {/* Category Cards */}
      <div className="space-y-6">
        {categories.map((cat, idx) => (
          <div
            key={idx}
            className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card"
          >
            {/* Category Title */}
            <div className="flex items-center gap-2 mb-4">
              <span className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800">{cat.icon}</span>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">{cat.title}</h3>
            </div>

            {/* Matched vs Missing in this category */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Present Skills */}
              <div>
                <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Already in Your Resume ({cat.matched.length})
                </h5>
                {cat.matched.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {cat.matched.map((s, i) => (
                      <SkillBadge key={i} name={s} status="matched" />
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-400 italic">No skills currently detected in this category.</p>
                )}
              </div>

              {/* Missing Skills with Learning Path */}
              <div>
                <h5 className="text-xs font-bold uppercase tracking-wider text-rose-500 mb-2">
                  Skills to Acquire ({cat.missing.length})
                </h5>
                <div className="space-y-3">
                  {cat.missing.map((item, i) => (
                    <div
                      key={i}
                      className="p-3 rounded-xl border border-rose-100 dark:border-rose-950/60 bg-rose-50/30 dark:bg-rose-950/20"
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <SkillBadge name={item.name} status="missing" priority={item.priority} />
                      </div>
                      <div className="text-[11px] text-slate-600 dark:text-slate-300 space-y-1 mt-2">
                        <div>
                          <strong className="text-slate-800 dark:text-slate-200">Roadmap:</strong> {item.roadmap}
                        </div>
                        <div>
                          <strong className="text-slate-800 dark:text-slate-200">Recommended Project:</strong> {item.project}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillGapPage;
