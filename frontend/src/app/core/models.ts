// The shapes of the JSON we exchange with the Spring Boot API.

export type Priority = 'URGENT' | 'HIGH' | 'NORMAL' | 'LOW';
export type ProjectColor = 'LIME' | 'GOLD' | 'MINT' | 'GRAY';

export const PRIORITIES: Priority[] = ['URGENT', 'HIGH', 'NORMAL', 'LOW'];

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface TaskInput {
  title: string;
  notes: string | null;
  priority: Priority;
  category: string | null;
  dueDate: string | null; // "2026-12-24"
  dueTime: string | null; // "14:30:00"
  projectId: string | null;
}

export interface Task extends TaskInput {
  id: string;
  completedAt: string | null; // null while the task is active
}

export interface ProjectInput {
  name: string;
  description: string | null;
  milestone: string | null;
  color: ProjectColor;
  dueDate: string | null;
}

export interface Project extends ProjectInput {
  id: string;
}

// Tailwind only finds class names that are written in full, so we list them here.
export const COLOR_BG: Record<ProjectColor, string> = {
  LIME: 'bg-primary-container',
  GOLD: 'bg-secondary-container',
  MINT: 'bg-tertiary-container',
  GRAY: 'bg-outline',
};

/** A short code to show for a task: the end of its long MongoDB id, like "TF-9A3F". */
export function taskCode(task: Task): string {
  return `TF-${task.id.slice(-4).toUpperCase()}`;
}
