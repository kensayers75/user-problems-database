import type { Problem, CreateProblemData, Theme, Persona, Status } from '../types/index';

const API_BASE = 'http://localhost:3001/api';

export const api = {
  // Themes
  getThemes: async (): Promise<Theme[]> => {
    const response = await fetch(`${API_BASE}/themes`);
    if (!response.ok) throw new Error('Failed to fetch themes');
    return response.json();
  },

  createTheme: async (data: { name: string; description?: string; color?: string }): Promise<Theme> => {
    const response = await fetch(`${API_BASE}/themes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to create theme');
    return response.json();
  },

  // Problems
  getProblems: async (filters?: {
    persona?: Persona | 'ALL';
    themes?: string[];
    status?: Status;
    sort?: string;
  }): Promise<Problem[]> => {
    const params = new URLSearchParams();

    if (filters?.persona && filters.persona !== 'ALL') {
      params.append('persona', filters.persona);
    }

    if (filters?.themes && filters.themes.length > 0) {
      params.append('themes', filters.themes.join(','));
    }

    if (filters?.status) {
      params.append('status', filters.status);
    }

    if (filters?.sort) {
      params.append('sort', filters.sort);
    }

    const response = await fetch(`${API_BASE}/problems?${params}`);
    if (!response.ok) throw new Error('Failed to fetch problems');
    return response.json();
  },

  getProblem: async (id: string): Promise<Problem> => {
    const response = await fetch(`${API_BASE}/problems/${id}`);
    if (!response.ok) throw new Error('Failed to fetch problem');
    return response.json();
  },

  createProblem: async (data: CreateProblemData): Promise<Problem> => {
    const response = await fetch(`${API_BASE}/problems`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to create problem');
    return response.json();
  },

  updateProblem: async (id: string, data: Partial<CreateProblemData>): Promise<Problem> => {
    const response = await fetch(`${API_BASE}/problems/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to update problem');
    return response.json();
  },

  deleteProblem: async (id: string): Promise<void> => {
    const response = await fetch(`${API_BASE}/problems/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete problem');
  },
};
