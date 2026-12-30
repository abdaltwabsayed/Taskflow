import { Injectable, effect, signal } from '@angular/core';
import { Project, Task } from './models';

/** Screen state shared between components: open dialogs, the sidebar and the mouse light. */
@Injectable({ providedIn: 'root' })
export class UiService {
  // null = closed. An empty object opens the form for a new item.
  readonly taskDialog = signal<{ task?: Task; dueDate?: string; projectId?: string } | null>(null);
  readonly projectDialog = signal<{ project?: Project } | null>(null);

  readonly drawerOpen = signal(false); // mobile
  readonly sidebarCollapsed = signal(localStorage.getItem('taskflow.collapsed') === 'true'); // desktop
  readonly mouseLight = signal(localStorage.getItem('taskflow.mouseLight') !== 'false');

  constructor() {
    effect(() => localStorage.setItem('taskflow.collapsed', String(this.sidebarCollapsed())));
    effect(() => localStorage.setItem('taskflow.mouseLight', String(this.mouseLight())));
  }
}
