import { useState, useEffect } from 'react';
import { api } from '../services/api';
import type { Problem, Theme, Persona } from '../types/index';
import ProblemCard from '../components/ProblemCard';
import Filters from '../components/Filters';

function ProblemList() {
  const [problems, setProblems] = useState<Problem[]>([]);
  const [themes, setThemes] = useState<Theme[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<{
    persona: Persona | 'ALL';
    themeIds: string[];
  }>({
    persona: 'ALL',
    themeIds: [],
  });

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    loadProblems();
  }, [filters]);

  const loadData = async () => {
    try {
      const [themesData] = await Promise.all([
        api.getThemes(),
      ]);
      setThemes(themesData);
    } catch (error) {
      console.error('Failed to load data:', error);
    }
  };

  const loadProblems = async () => {
    setLoading(true);
    try {
      const data = await api.getProblems({
        persona: filters.persona,
        themes: filters.themeIds.length > 0 ? filters.themeIds : undefined,
      });
      setProblems(data);
    } catch (error) {
      console.error('Failed to load problems:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">User Problems</h2>
        <p className="text-gray-600">
          Browse and filter problems by persona and theme
        </p>
      </div>

      <Filters
        themes={themes}
        selectedPersona={filters.persona}
        selectedThemeIds={filters.themeIds}
        onPersonaChange={(persona) => setFilters({ ...filters, persona })}
        onThemeChange={(themeIds) => setFilters({ ...filters, themeIds })}
      />

      {loading ? (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading problems...</p>
        </div>
      ) : problems.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <p className="text-gray-500 text-lg">No problems found</p>
          <p className="text-gray-400 mt-2">Try adjusting your filters or add a new problem</p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="text-sm text-gray-600 mb-4">
            Showing {problems.length} problem{problems.length !== 1 ? 's' : ''}
          </div>
          {problems.map((problem) => (
            <ProblemCard key={problem.id} problem={problem} />
          ))}
        </div>
      )}
    </div>
  );
}

export default ProblemList;
