import { Component, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth.service';
import { I18nService } from '../../core/i18n/i18n.service';
import { taskCode } from '../../core/models';
import { UiService } from '../../core/ui.service';
import { WorkspaceService, compareByDue } from '../../core/workspace.service';
import { PoemQuote } from '../../shared/poem-quote';
import { TaskRow } from '../../shared/task-row';
import { calculateStats } from './stats';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink, TaskRow, PoemQuote],
  templateUrl: './dashboard.html',
})
export class Dashboard {
  private auth = inject(AuthService);
  protected i18n = inject(I18nService);
  protected ui = inject(UiService);
  protected workspace = inject(WorkspaceService);

  // From the URL: /?project=<id> or /?category=Engineering
  readonly project = input<string>();
  readonly category = input<string>();

  protected search = signal('');
  protected tab = signal<'all' | 'active' | 'completed'>('all');
  protected tabs = ['all', 'active', 'completed'] as const;

  protected stats = computed(() => calculateStats(this.workspace.tasks(), this.workspace.today()));
  protected busiestDay = computed(() => Math.max(1, ...this.stats().week.map((day) => day.count)));
  protected activeToday = computed(
    () =>
      this.workspace.activeTasks().filter((t) => t.dueDate && t.dueDate <= this.workspace.today())
        .length,
  );

  protected greeting = computed(() => {
    const hour = new Date().getHours();
    const name = this.auth.user()?.name.split(' ')[0] ?? '';
    if (hour < 12) return this.i18n.t('dashboard.morning', { name });
    if (hour < 18) return this.i18n.t('dashboard.afternoon', { name });
    return this.i18n.t('dashboard.evening', { name });
  });

  protected heading = computed(() => {
    if (this.project()) return this.workspace.project(this.project()!)?.name;
    return this.category() || this.i18n.t(this.search() ? 'dashboard.results' : 'dashboard.priorities');
  });

  /** Today's tasks, or every matching task when there is a search or a filter. */
  protected matching = computed(() => {
    const today = this.workspace.today();
    const search = this.search().trim().toLowerCase();
    const filtered = !!(search || this.project() || this.category());

    return this.workspace
      .tasks()
      .filter((task) => {
        if (!filtered) {
          const overdue = !task.completedAt && !!task.dueDate && task.dueDate < today;
          return task.dueDate === today || overdue;
        }
        return (
          (!search || `${task.title} ${task.notes ?? ''} ${taskCode(task)}`.toLowerCase().includes(search)) &&
          (!this.project() || task.projectId === this.project()) &&
          (!this.category() || task.category === this.category())
        );
      })
      .sort((a, b) => Number(!!a.completedAt) - Number(!!b.completedAt) || compareByDue(a, b));
  });

  protected visible = computed(() =>
    this.matching().filter(
      (task) => this.tab() === 'all' || (this.tab() === 'completed') === !!task.completedAt,
    ),
  );

  newTask() {
    this.ui.taskDialog.set({ projectId: this.project() });
  }
}
