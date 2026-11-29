import React, { useState } from 'react';
import {
  HelpCircle,
  Code2,
  Briefcase,
  Users2,
  ChevronDown,
  ChevronUp,
  Sparkles,
  BookOpen,
  Filter
} from 'lucide-react';

const InterviewPrepPage = () => {
  const [activeTab, setActiveTab] = useState('ALL');
  const [activeDifficulty, setActiveDifficulty] = useState('ALL');
  const [expandedId, setExpandedId] = useState(1);

  const questions = [
    {
      id: 1,
      category: 'TECHNICAL',
      difficulty: 'INTERMEDIATE',
      skill: 'Java & Spring Boot',
      question: 'How does Spring Boot manage dependency injection, and what is the difference between @Component, @Service, and @Repository?',
      answerStructure: {
        coreConcept: 'Explain Inversion of Control (IoC) and ApplicationContext container lifecycle.',
        keyDetails: '@Component is the generic stereotype. @Service denotes business logic semantics. @Repository enables automatic persistence exception translation for database errors.',
        codeSnippetExample: '@Service\npublic class ResumeAnalyzerService {\n  private final SkillRepository repo;\n  public ResumeAnalyzerService(SkillRepository repo) {\n    this.repo = repo;\n  }\n}'
      }
    },
    {
      id: 2,
      category: 'TECHNICAL',
      difficulty: 'ADVANCED',
      skill: 'Database & SQL',
      question: 'How would you detect and optimize a slow query in MySQL for a high-traffic table with millions of rows?',
      answerStructure: {
        coreConcept: 'Use EXPLAIN and ANALYZE to inspect the query execution plan (checking for index range scans vs full table scans).',
        keyDetails: 'Check indexing (composite index cardinality), avoid SELECT *, implement covered indexes, and evaluate query caching (e.g. Redis).',
        codeSnippetExample: 'EXPLAIN SELECT r.id, r.original_filename FROM resumes r WHERE r.user_id = 42 ORDER BY r.upload_date DESC LIMIT 10;'
      }
    },
    {
      id: 3,
      category: 'PROJECT',
      difficulty: 'INTERMEDIATE',
      skill: 'Distributed Architecture',
      question: 'In your E-Commerce Microservices project, how did you handle user authentication and token invalidation across services?',
      answerStructure: {
        coreConcept: 'Stateless JWT verification via an API Gateway / Spring Cloud Gateway filter.',
        keyDetails: 'The client sends Bearer JWT in the Authorization header. The Gateway validates token signature and claims. For logout or token invalidation, a distributed Redis blocklist with TTL matching token expiration is consulted.',
        codeSnippetExample: 'String token = request.getHeader("Authorization").replace("Bearer ", "");\nif (redisTemplate.hasKey("blacklist:" + token)) throw new UnauthorizedException();'
      }
    },
    {
      id: 4,
      category: 'TECHNICAL',
      difficulty: 'BEGINNER',
      skill: 'React.js',
      question: 'What is the Virtual DOM in React, and how does the reconciliation diffing algorithm optimize browser rendering?',
      answerStructure: {
        coreConcept: 'The Virtual DOM is an in-memory lightweight representation of the actual DOM tree.',
        keyDetails: 'When state changes, React constructs a new virtual tree, computes the minimal diff against the previous snapshot (O(n) heuristic algorithm), and batches actual DOM updates to avoid expensive reflows.',
        codeSnippetExample: 'const [score, setScore] = useState(0); // Triggers selective re-render of dependent nodes'
      }
    },
    {
      id: 5,
      category: 'BEHAVIORAL',
      difficulty: 'INTERMEDIATE',
      skill: 'Agile & Collaboration',
      question: 'Tell me about a time when you had to debug an unexpected production issue under a tight deadline.',
      answerStructure: {
        coreConcept: 'Use the STAR methodology (Situation, Task, Action, Result).',
        keyDetails: 'Situation: A file upload parsing error was dropping 15% of DOCX resumes due to unexpected XML namespaces. Task: Isolate and fix within 4 hours before campus hiring drive. Action: Created unit tests simulating varied docx schemas and updated zip-stream unpacker. Result: Zero upload dropoffs and successful deployment.',
        codeSnippetExample: null
      }
    },
    {
      id: 6,
      category: 'TECHNICAL',
      difficulty: 'ADVANCED',
      skill: 'AI / NLP',
      question: 'How does TF-IDF calculate term relevance compared to simple word count, and why is Cosine Similarity preferred over Euclidean distance for text matching?',
      answerStructure: {
        coreConcept: 'TF-IDF penalizes universally frequent words (like "the", "experience") while boosting terms unique to candidate profiles.',
        keyDetails: 'Cosine similarity measures the angle between document vectors rather than vector magnitude, meaning it is not biased by resume length or wordiness.',
        codeSnippetExample: 'cosine_sim = dot(vA, vB) / (norm(vA) * norm(vB))'
      }
    }
  ];

  const filteredQuestions = questions.filter((q) => {
    if (activeTab !== 'ALL' && q.category !== activeTab) return false;
    if (activeDifficulty !== 'ALL' && q.difficulty !== activeDifficulty) return false;
    return true;
  });

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600 dark:text-brand-400 uppercase tracking-wider mb-1">
          <HelpCircle className="w-4 h-4 text-emerald-500" />
          <span>Targeted Technical & Behavioral Mock Engine</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          AI Interview Preparation Questions
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Interview questions generated based on your resume's technical skills and project claims.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card">
        {/* Category Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto">
          {['ALL', 'TECHNICAL', 'PROJECT', 'BEHAVIORAL'].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                activeTab === cat
                  ? 'bg-brand-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {cat === 'ALL' ? 'All Questions' : cat.charAt(0) + cat.slice(1).toLowerCase()}
            </button>
          ))}
        </div>

        {/* Difficulty Selector */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400 font-medium">Difficulty:</span>
          {['ALL', 'BEGINNER', 'INTERMEDIATE', 'ADVANCED'].map((diff) => (
            <button
              key={diff}
              onClick={() => setActiveDifficulty(diff)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                activeDifficulty === diff
                  ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                  : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {diff}
            </button>
          ))}
        </div>
      </div>

      {/* Questions Accordion List */}
      <div className="space-y-4">
        {filteredQuestions.map((item) => {
          const isOpen = expandedId === item.id;
          return (
            <div
              key={item.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-card overflow-hidden transition-all"
            >
              {/* Question Header */}
              <button
                onClick={() => setExpandedId(isOpen ? null : item.id)}
                className="w-full p-5 text-left flex items-start justify-between gap-4 hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition-colors"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-brand-50 text-brand-700 dark:bg-brand-950 dark:text-brand-300">
                      {item.category}
                    </span>
                    <span
                      className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                        item.difficulty === 'ADVANCED'
                          ? 'bg-rose-50 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                          : item.difficulty === 'INTERMEDIATE'
                          ? 'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                          : 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                      }`}
                    >
                      {item.difficulty}
                    </span>
                    <span className="text-xs text-slate-400 font-medium">• {item.skill}</span>
                  </div>
                  <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-snug">
                    {item.question}
                  </h4>
                </div>
                <div className="p-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 shrink-0">
                  {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </div>
              </button>

              {/* Answer Blueprint (Collapsible) */}
              {isOpen && (
                <div className="px-5 pb-5 pt-2 border-t border-slate-100 dark:border-slate-800 space-y-3 bg-slate-50/40 dark:bg-slate-950/20">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
                    Recommended Answer Blueprint
                  </h5>
                  <div className="text-xs text-slate-700 dark:text-slate-300 space-y-2">
                    <div>
                      <strong className="text-slate-900 dark:text-white">Core Principle:</strong>{' '}
                      {item.answerStructure.coreConcept}
                    </div>
                    <div>
                      <strong className="text-slate-900 dark:text-white">Key Technical Points:</strong>{' '}
                      {item.answerStructure.keyDetails}
                    </div>
                    {item.answerStructure.codeSnippetExample && (
                      <div className="mt-2">
                        <strong className="text-slate-900 dark:text-white block mb-1">
                          Conceptual Code Implementation:
                        </strong>
                        <pre className="p-3 rounded-xl bg-slate-900 text-slate-100 font-mono text-[11px] overflow-x-auto leading-relaxed">
                          {item.answerStructure.codeSnippetExample}
                        </pre>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default InterviewPrepPage;
