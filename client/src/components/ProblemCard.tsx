import type { Problem } from '../types/index';

interface ProblemCardProps {
  problem: Problem;
}

function ProblemCard({ problem }: ProblemCardProps) {
  const priorityConfig = {
    LOW: { bg: 'bg-slate-100', text: 'text-slate-700', icon: '●' },
    MEDIUM: { bg: 'bg-blue-100', text: 'text-blue-700', icon: '●●' },
    HIGH: { bg: 'bg-orange-100', text: 'text-orange-700', icon: '●●●' },
    CRITICAL: { bg: 'bg-red-100', text: 'text-red-700', icon: '🔥' },
  };

  const personaConfig = {
    BUYER: { bg: 'bg-purple-100', text: 'text-purple-700', icon: '🛒' },
    ENGINEER: { bg: 'bg-emerald-100', text: 'text-emerald-700', icon: '⚙️' },
    BOTH: { bg: 'bg-indigo-100', text: 'text-indigo-700', icon: '👥' },
  };

  const statusConfig = {
    NEW: { bg: 'bg-blue-100', text: 'text-blue-700', border: 'border-blue-300' },
    INVESTIGATING: { bg: 'bg-amber-100', text: 'text-amber-700', border: 'border-amber-300' },
    RESOLVED: { bg: 'bg-emerald-100', text: 'text-emerald-700', border: 'border-emerald-300' },
    WONT_FIX: { bg: 'bg-gray-100', text: 'text-gray-700', border: 'border-gray-300' },
  };

  const priority = priorityConfig[problem.priority];
  const persona = personaConfig[problem.persona];
  const status = statusConfig[problem.status];

  return (
    <div className="group bg-white rounded-xl shadow-md border-2 border-gray-100 p-6 hover:shadow-2xl hover:border-blue-200 transition-all duration-300 hover:-translate-y-1">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
            {problem.title}
          </h3>
          <div className="flex items-center gap-2">
            <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold ${priority.bg} ${priority.text}`}>
              <span>{priority.icon}</span>
              {problem.priority}
            </span>
            <span className={`inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-semibold border-2 ${status.bg} ${status.text} ${status.border}`}>
              {problem.status.replace('_', ' ')}
            </span>
          </div>
        </div>
      </div>

      <p className="text-gray-600 mb-5 line-clamp-3 leading-relaxed">{problem.description}</p>

      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold ${persona.bg} ${persona.text}`}>
            <span>{persona.icon}</span>
            {problem.persona}
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {problem.themes.map((theme) => (
            <span
              key={theme.id}
              className="inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-bold text-white shadow-md hover:shadow-lg transition-shadow"
              style={{ backgroundColor: theme.color || '#6B7280' }}
            >
              {theme.name}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-400">
        <span className="flex items-center gap-1">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          {new Date(problem.createdAt).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
          })}
        </span>
      </div>
    </div>
  );
}

export default ProblemCard;
