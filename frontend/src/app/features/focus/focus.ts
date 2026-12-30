import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService } from '../../core/i18n/i18n.service';
import { UiService } from '../../core/ui.service';
import { WorkspaceService } from '../../core/workspace.service';
import { TaskRow } from '../../shared/task-row';

/** Shows the most important task first, and a calm message when everything is done. */
@Component({
  selector: 'app-focus',
  imports: [RouterLink, TaskRow],
  templateUrl: './focus.html',
})
export class Focus {
  protected i18n = inject(I18nService);
  protected ui = inject(UiService);
  protected workspace = inject(WorkspaceService);

  protected next = computed(() => this.workspace.focusQueue().at(0));
  protected later = computed(() => this.workspace.focusQueue().slice(1));
}
