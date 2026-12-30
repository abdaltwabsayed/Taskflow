import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TextKey } from '../../core/i18n/en';
import { I18nService } from '../../core/i18n/i18n.service';
import { COLOR_BG } from '../../core/models';
import { UiService } from '../../core/ui.service';
import { WorkspaceService } from '../../core/workspace.service';
import { percent } from '../dashboard/stats';

const NEUTRAL = 'bg-surface-container-highest text-on-surface-variant border border-outline-variant';

@Component({
  selector: 'app-projects',
  imports: [RouterLink],
  templateUrl: './projects.html',
})
export class Projects {
  protected i18n = inject(I18nService);
  protected ui = inject(UiService);
  protected workspace = inject(WorkspaceService);
  protected colors = COLOR_BG;

  /** Each project together with its progress. */
  protected cards = computed(() =>
    this.workspace.projects().map((project) => {
      const tasks = this.workspace.tasks().filter((task) => task.projectId === project.id);
      const done = tasks.filter((task) => task.completedAt).length;
      const progress = percent(done, tasks.length);
      const late = !!project.dueDate && project.dueDate < this.workspace.today();
      return { project, done, total: tasks.length, progress, status: this.status(done, tasks.length, late) };
    }),
  );

  private status(done: number, total: number, late: boolean): { label: TextKey; style: string } {
    if (total > 0 && done === total) return { label: 'projects.statusDone', style: NEUTRAL };
    if (late) return { label: 'projects.statusLate', style: 'bg-secondary-container text-on-secondary' };
    if (done === 0) return { label: 'projects.statusNew', style: NEUTRAL };
    if (done / total >= 0.8) return { label: 'projects.statusNear', style: 'bg-tertiary-container text-on-tertiary' };
    return { label: 'projects.statusTrack', style: 'bg-primary-container text-on-primary' };
  }
}
