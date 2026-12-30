import { Component, computed, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../core/auth.service';
import { I18nService } from '../core/i18n/i18n.service';
import { COLOR_BG } from '../core/models';
import { UiService } from '../core/ui.service';
import { WorkspaceService } from '../core/workspace.service';
import { addDays } from '../core/dates';

/** Desktop: a rail that collapses to icons. Mobile: a drawer that slides over the page. */
@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
})
export class Sidebar {
  protected auth = inject(AuthService);
  protected i18n = inject(I18nService);
  protected ui = inject(UiService);
  protected workspace = inject(WorkspaceService);
  protected colors = COLOR_BG;

  protected links = computed(() => {
    const today = this.workspace.today();
    const active = this.workspace.activeTasks();
    const due = (from: string, to: string) =>
      active.filter((task) => task.dueDate && task.dueDate >= from && task.dueDate <= to).length;
    return [
      { path: '/', icon: 'dashboard', label: 'nav.dashboard', count: due('', today) },
      { path: '/projects', icon: 'folder_open', label: 'nav.projects', count: this.workspace.projects().length },
      { path: '/upcoming', icon: 'calendar_month', label: 'nav.upcoming', count: due(today, addDays(today, 6)) },
      { path: '/focus', icon: 'spa', label: 'nav.focus', count: this.workspace.focusQueue().length },
    ] as const;
  });

  protected footerLinks = [
    { path: '/settings', icon: 'settings', label: 'nav.settings' },
    { path: '/about', icon: 'info', label: 'nav.about' },
  ] as const;

  protected projects = computed(() =>
    this.workspace.projects().map((project) => ({
      ...project,
      count: this.workspace.activeTasks().filter((task) => task.projectId === project.id).length,
    })),
  );
}
