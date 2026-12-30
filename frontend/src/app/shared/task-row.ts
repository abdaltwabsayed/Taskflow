import { Component, computed, inject, input } from '@angular/core';
import { I18nService } from '../core/i18n/i18n.service';
import { COLOR_BG, Priority, Task, taskCode } from '../core/models';
import { UiService } from '../core/ui.service';
import { WorkspaceService } from '../core/workspace.service';

const PRIORITY_STYLE: Record<Priority, string> = {
  URGENT: 'bg-error-container text-on-error-container',
  HIGH: 'bg-secondary-container text-on-secondary',
  NORMAL: 'bg-surface-container-highest text-on-surface-variant border border-outline-variant',
  LOW: 'text-outline border border-outline-variant',
};

@Component({
  selector: 'app-task-row',
  templateUrl: './task-row.html',
})
export class TaskRow {
  protected i18n = inject(I18nService);
  protected ui = inject(UiService);
  protected workspace = inject(WorkspaceService);
  protected colors = COLOR_BG;
  protected code = taskCode;
  protected priorityStyle = PRIORITY_STYLE;

  readonly task = input.required<Task>();

  protected project = computed(() => this.workspace.project(this.task().projectId));

  protected overdue = computed(() => {
    const { dueDate, completedAt } = this.task();
    return !completedAt && dueDate !== null && dueDate < this.workspace.today();
  });

  /** The time for today's tasks, the date for the others. */
  protected due = computed(() => {
    const { dueDate, dueTime } = this.task();
    if (!dueDate) return null;
    if (dueDate !== this.workspace.today()) return this.i18n.date(dueDate);
    return dueTime ? this.i18n.time(dueTime) : this.i18n.t('upcoming.today');
  });
}
