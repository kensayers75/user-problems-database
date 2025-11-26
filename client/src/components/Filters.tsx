import type { Theme, Persona } from '../types/index';

interface FiltersProps {
  themes: Theme[];
  selectedPersona: Persona | 'ALL';
  selectedThemeIds: string[];
  onPersonaChange: (persona: Persona | 'ALL') => void;
  onThemeChange: (themeIds: string[]) => void;
}

function Filters({
  themes,
  selectedPersona,
  selectedThemeIds,
  onPersonaChange,
  onThemeChange,
}: FiltersProps) {
  const toggleTheme = (themeId: string) => {
    if (selectedThemeIds.includes(themeId)) {
      onThemeChange(selectedThemeIds.filter(id => id !== themeId));
    } else {
      onThemeChange([...selectedThemeIds, themeId]);
    }
  };

  const clearAllFilters = () => {
    onPersonaChange('ALL');
    onThemeChange([]);
  };

  const hasActiveFilters = selectedPersona !== 'ALL' || selectedThemeIds.length > 0;

  const personaConfig = {
    ALL: { icon: '🌐', label: 'All Personas' },
    BUYER: { icon: '🛒', label: 'Buyer' },
    ENGINEER: { icon: '⚙️', label: 'Engineer' },
    BOTH: { icon: '👥', label: 'Both' },
  };

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-xl border-2 border-gray-100 p-8 mb-8">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-gray-900">Filters</h3>
          {hasActiveFilters && (
            <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
              {(selectedPersona !== 'ALL' ? 1 : 0) + selectedThemeIds.length} active
            </span>
          )}
        </div>
        {hasActiveFilters && (
          <button
            onClick={clearAllFilters}
            className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-all"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
            Clear all
          </button>
        )}
      </div>

      <div className="space-y-8">
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-4 uppercase tracking-wider flex items-center gap-2">
            <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            Persona Type
          </label>
          <div className="flex flex-wrap gap-3">
            {(['ALL', 'BUYER', 'ENGINEER', 'BOTH'] as const).map((persona) => {
              const config = personaConfig[persona];
              return (
                <button
                  key={persona}
                  onClick={() => onPersonaChange(persona)}
                  className={`px-6 py-3 rounded-xl font-semibold transition-all duration-200 flex items-center gap-2 ${
                    selectedPersona === persona
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/30 scale-105'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:scale-105'
                  }`}
                >
                  <span className="text-lg">{config.icon}</span>
                  {config.label}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-4 uppercase tracking-wider flex items-center gap-2">
            <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
            </svg>
            Themes
            {selectedThemeIds.length > 0 && (
              <span className="ml-auto text-xs bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full">
                {selectedThemeIds.length} selected
              </span>
            )}
          </label>
          <div className="flex flex-wrap gap-3">
            {themes.map((theme) => {
              const isSelected = selectedThemeIds.includes(theme.id);
              return (
                <button
                  key={theme.id}
                  onClick={() => toggleTheme(theme.id)}
                  className={`px-5 py-2.5 rounded-xl font-bold transition-all duration-200 flex items-center gap-2 ${
                    isSelected
                      ? 'text-white shadow-lg scale-105 ring-2 ring-white ring-offset-2'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:scale-105'
                  }`}
                  style={
                    isSelected
                      ? { backgroundColor: theme.color || '#6B7280' }
                      : {}
                  }
                >
                  {theme.color && (
                    <div
                      className={`w-3 h-3 rounded-full ${isSelected ? 'ring-2 ring-white' : ''}`}
                      style={{ backgroundColor: theme.color }}
                    />
                  )}
                  {theme.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Filters;
