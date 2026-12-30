import { Component, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { I18nService } from '../core/i18n/i18n.service';
import { UiService } from '../core/ui.service';
import { WorkspaceService } from '../core/workspace.service';
import { ProjectDialog } from '../shared/project-dialog';
import { TaskDialog } from '../shared/task-dialog';
import { Sidebar } from './sidebar';

/** The frame around every page after login. */
@Component({
  selector: 'app-shell',
  imports: [RouterOutlet, Sidebar, TaskDialog, ProjectDialog],
  templateUrl: './shell.html',
  host: {
    '(document:keydown)': 'shortcut($event)',
    '(window:focus)': 'workspace.refreshToday()',
  },
})
export class Shell {
  protected i18n = inject(I18nService);
  protected ui = inject(UiService);
  protected workspace = inject(WorkspaceService);
  private router = inject(Router);

  constructor() {
    this.ui.drawerOpen.set(false);
    this.ui.taskDialog.set(null);
    this.ui.projectDialog.set(null);
    this.workspace.load();
  }

  /** N = new task, / = search, G = projects, Escape = close the mobile menu. */
  async shortcut(event: KeyboardEvent) {
    if (event.key === 'Escape') this.ui.drawerOpen.set(false);

    const target = event.target as HTMLElement;
    const typing = !!target.closest('input, textarea, select, dialog');
    if (typing || event.ctrlKey || event.metaKey || event.altKey) return;

    // event.code is the physical key, so this also works with an Arabic keyboard.
    if (event.code === 'KeyN') {
      event.preventDefault();
      this.ui.taskDialog.set({});
    } else if (event.code === 'KeyG') {
      this.router.navigateByUrl('/projects');
    } else if (event.key === '/' || event.code === 'Slash') {
      event.preventDefault();
      if (this.router.url.split('?')[0] !== '/') await this.router.navigateByUrl('/');
      setTimeout(() => document.getElementById('task-search')?.focus());
    }
  }
}
