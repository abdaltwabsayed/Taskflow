import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Observable, forkJoin, tap } from 'rxjs';
import { toIso } from './dates';
import { PRIORITIES, Project, ProjectInput, Task, TaskInput } from './models';

/** Holds the user's tasks and projects. Every page reads from here, so they always agree. */
@Injectable({ providedIn: 'root' })
export class WorkspaceService {
  private http = inject(HttpClient);

  readonly tasks = signal<Task[]>([]);
  readonly projects = signal<Project[]>([]);
  readonly status = signal<'loading' | 'ready' | 'error'>('loading');
  readonly actionFailed = signal(false);
  readonly today = signal(toIso(new Date()));

  readonly activeTasks = computed(() => this.tasks().filter((task) => !task.completedAt));
  readonly categories = computed(() =>
    [...new Set(this.tasks().flatMap((task) => task.category ?? []))].sort(),
  );

  /** Unfinished tasks that are due by today or have no date, most important first. */
  readonly focusQueue = computed(() =>
    this.activeTasks()
      .filter((task) => !task.dueDate || task.dueDate <= this.today())
      .sort(
        (a, b) =>
          PRIORITIES.indexOf(a.priority) - PRIORITIES.indexOf(b.priority) || compareByDue(a, b),
      ),
  );

  load() {
    this.tasks.set([]);
    this.projects.set([]);
    this.status.set('loading');
    this.actionFailed.set(false);
    forkJoin({
      tasks: this.http.get<Task[]>('/api/tasks'),
      projects: this.http.get<Project[]>('/api/projects'),
    }).subscribe({
      next: ({ tasks, projects }) => {
        this.tasks.set(tasks);
        this.projects.set(projects);
        this.status.set('ready');
      },
      error: () => this.status.set('error'),
    });
  }

  /** Keeps "today" right when the app stays open past midnight. */
  refreshToday() {
    this.today.set(toIso(new Date()));
  }

  project(id: string | null): Project | undefined {
    return this.projects().find((project) => project.id === id);
  }

  loadSampleData() {
    this.run(this.http.post<void>('/api/sample-data', {}), () => this.load());
  }

  toggleTask(task: Task) {
    this.run(
      this.http.patch<Task>(`/api/tasks/${task.id}/completed`, { completed: !task.completedAt }),
      (saved) => this.tasks.update((tasks) => replaceOrAdd(tasks, saved)),
    );
  }

  /** Creates the task, or updates it when an id is given. */
  saveTask(input: TaskInput, id?: string) {
    const request = id
      ? this.http.put<Task>(`/api/tasks/${id}`, input)
      : this.http.post<Task>('/api/tasks', input);
    return request.pipe(tap((saved) => this.tasks.update((tasks) => replaceOrAdd(tasks, saved))));
  }

  deleteTask(id: string) {
    return this.http
      .delete<void>(`/api/tasks/${id}`)
      .pipe(tap(() => this.tasks.update((tasks) => tasks.filter((task) => task.id !== id))));
  }

  saveProject(input: ProjectInput, id?: string) {
    const request = id
      ? this.http.put<Project>(`/api/projects/${id}`, input)
      : this.http.post<Project>('/api/projects', input);
    return request.pipe(tap((saved) => this.projects.update((all) => replaceOrAdd(all, saved))));
  }

  deleteProject(id: string) {
    return this.http.delete<void>(`/api/projects/${id}`).pipe(
      tap(() => {
        this.projects.update((all) => all.filter((project) => project.id !== id));
        this.tasks.update((tasks) =>
          tasks.map((task) => (task.projectId === id ? { ...task, projectId: null } : task)),
        );
      }),
    );
  }

  /** Sends a request and shows the error banner if it fails. */
  private run<T>(request: Observable<T>, onSuccess: (result: T) => void) {
    this.actionFailed.set(false);
    request.subscribe({ next: onSuccess, error: () => this.actionFailed.set(true) });
  }
}

/** Earliest first. Tasks without a date or time go last. */
export function compareByDue(a: Task, b: Task): number {
  const key = (task: Task) => `${task.dueDate ?? '9999-99-99'} ${task.dueTime ?? '99:99'}`;
  return key(a).localeCompare(key(b));
}

function replaceOrAdd<T extends { id: string }>(items: T[], saved: T): T[] {
  return items.some((item) => item.id === saved.id)
    ? items.map((item) => (item.id === saved.id ? saved : item))
    : [...items, saved];
}
