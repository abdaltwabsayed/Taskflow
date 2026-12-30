import { Component, computed, inject, signal } from '@angular/core';
import { addDays } from '../../core/dates';
import { I18nService } from '../../core/i18n/i18n.service';
import { COLOR_BG } from '../../core/models';
import { UiService } from '../../core/ui.service';
import { WorkspaceService, compareByDue } from '../../core/workspace.service';
import { TaskRow } from '../../shared/task-row';

@Component({
  selector: 'app-upcoming',
  imports: [TaskRow],
  templateUrl: './upcoming.html',
})
export class Upcoming {
  protected i18n = inject(I18nService);
  protected ui = inject(UiService);
  protected workspace = inject(WorkspaceService);

  protected selectedDay = signal<string | null>(null); // null = the whole week

  protected week = computed(() =>
    [0, 1, 2, 3, 4, 5, 6].map((offset) => {
      const day = addDays(this.workspace.today(), offset);
      const tasks = this.workspace
        .activeTasks()
        .filter((task) => task.dueDate === day)
        .sort(compareByDue);
      // One dot per project color, like in the design
      const dots = [
        ...new Set(tasks.map((task) => COLOR_BG[this.workspace.project(task.projectId)?.color ?? 'GRAY'])),
      ];
      return { day, tasks, dots };
    }),
  );

  protected total = computed(() => this.week().reduce((sum, { tasks }) => sum + tasks.length, 0));

  /** The days listed under the calendar: only those with tasks. */
  protected groups = computed(() =>
    this.week().filter(
      ({ day, tasks }) => tasks.length && (!this.selectedDay() || day === this.selectedDay()),
    ),
  );

  protected select(day: string) {
    this.selectedDay.update((selected) => (selected === day ? null : day));
  }

  protected dayTitle(day: string): string {
    const date = this.i18n.date(day, { weekday: 'short', month: 'short', day: 'numeric' });
    if (day === this.workspace.today()) return `${this.i18n.t('upcoming.today')} · ${date}`;
    if (day === addDays(this.workspace.today(), 1)) return `${this.i18n.t('upcoming.tomorrow')} · ${date}`;
    return date;
  }
}
