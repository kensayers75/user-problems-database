export type Persona = 'BUYER' | 'ENGINEER' | 'BOTH';
export type Priority = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
export type Status = 'NEW' | 'INVESTIGATING' | 'RESOLVED' | 'WONT_FIX';

export interface Theme {
  id: string;
  name: string;
  description?: string;
  color?: string;
  createdAt: string;
}

export interface Problem {
  id: string;
  title: string;
  description: string;
  persona: Persona;
  priority: Priority;
  status: Status;
  tags: string[];
  themes: Theme[];
  createdAt: string;
  updatedAt: string;
}

export interface CreateProblemData {
  title: string;
  description: string;
  persona: Persona;
  themeIds: string[];
  priority?: Priority;
  status?: Status;
  tags?: string[];
}
