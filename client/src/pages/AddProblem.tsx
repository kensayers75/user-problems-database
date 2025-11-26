import { useState, useEffect } from 'react';
import { api } from '../services/api';
import type { Theme, Persona, Priority } from '../types/index';

interface AddProblemProps {
  onSuccess: () => void;
  onCancel: () => void;
}

function AddProblem({ onSuccess, onCancel }: AddProblemProps) {
  const [themes, setThemes] = useState<Theme[]>([]);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    persona: 'BUYER' as Persona,
    themeIds: [] as string[],
    priority: 'MEDIUM' as Priority,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    loadThemes();
  }, []);

  const loadThemes = async () => {
    try {
      const data = await api.getThemes();
      setThemes(data);
    } catch (err) {
      setError('Failed to load themes');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.themeIds.length === 0) {
      setError('Please select at least one theme');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await api.createProblem(formData);
      onSuccess();
    } catch (err) {
      setError('Failed to create problem. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const toggleTheme = (themeId: string) => {
    setFormData(prev => ({
      ...prev,
      themeIds: prev.themeIds.includes(themeId)
        ? prev.themeIds.filter(id => id !== themeId)
        : [...prev.themeIds, themeId]
    }));
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold mb-6">Add New Problem</h2>

        {error && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 text-red-700 rounded-md">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Problem Title *
            </label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Brief description of the problem"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Persona *
            </label>
            <select
              required
              value={formData.persona}
              onChange={(e) => setFormData({ ...formData, persona: e.target.value as Persona })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="BUYER">Buyer</option>
              <option value="ENGINEER">Engineer</option>
              <option value="BOTH">Both</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Themes * (Select at least one)
            </label>
            <div className="grid grid-cols-2 gap-3">
              {themes.map((theme) => (
                <label
                  key={theme.id}
                  className={`flex items-center p-3 border-2 rounded-md cursor-pointer transition-colors ${
                    formData.themeIds.includes(theme.id)
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={formData.themeIds.includes(theme.id)}
                    onChange={() => toggleTheme(theme.id)}
                    className="mr-3"
                  />
                  <div className="flex items-center gap-2">
                    {theme.color && (
                      <div
                        className="w-4 h-4 rounded"
                        style={{ backgroundColor: theme.color }}
                      />
                    )}
                    <span className="text-sm font-medium">{theme.name}</span>
                  </div>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Priority
            </label>
            <select
              value={formData.priority}
              onChange={(e) => setFormData({ ...formData, priority: e.target.value as Priority })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="LOW">Low</option>
              <option value="MEDIUM">Medium</option>
              <option value="HIGH">High</option>
              <option value="CRITICAL">Critical</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Detailed Description *
            </label>
            <textarea
              required
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={6}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Provide a detailed description of the problem..."
            />
          </div>

          <div className="flex gap-3 justify-end">
            <button
              type="button"
              onClick={onCancel}
              className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? 'Adding...' : 'Add Problem'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddProblem;
