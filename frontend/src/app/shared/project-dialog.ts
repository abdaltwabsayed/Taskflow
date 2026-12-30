import { Component, ElementRef, afterNextRender, inject, signal, viewChild } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Observable } from 'rxjs';
import { I18nService } from '../core/i18n/i18n.service';
import { COLOR_BG, ProjectColor } from '../core/models';
import { UiService } from '../core/ui.service';
import { WorkspaceService } from '../core/workspace.service';

/** The form for a new project, and for editing one. */
@Component({
  selector: 'app-project-dialog',
  imports: [ReactiveFormsModule],
  templateUrl: './project-dialog.html',
})
export class ProjectDialog {
  protected i18n = inject(I18nService);
  private workspace = inject(WorkspaceService);
  private ui = inject(UiService);
  private dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  protected project = this.ui.projectDialog()?.project;
  protected colors: ProjectColor[] = ['LIME', 'GOLD', 'MINT', 'GRAY'];
  protected colorStyle = COLOR_BG;
  protected saving = signal(false);
  protected failed = signal(false);

  protected form = inject(FormBuilder).nonNullable.group({
    name: [this.project?.name ?? '', [Validators.required, Validators.pattern(/\S/)]],
    description: [this.project?.description ?? ''],
    milestone: [this.project?.milestone ?? ''],
    color: [this.project?.color ?? 'LIME'],
    dueDate: [this.project?.dueDate ?? ''],
  });

  constructor() {
    afterNextRender(() => this.dialog().nativeElement.showModal());
  }

  save() {
    if (this.form.invalid) return this.form.markAllAsTouched();

    const value = this.form.getRawValue();
    const input = {
      ...value,
      description: value.description.trim() || null,
      milestone: value.milestone.trim() || null,
      dueDate: value.dueDate || null,
    };
    this.send(this.workspace.saveProject(input, this.project?.id));
  }

  remove() {
    if (this.project && confirm(this.i18n.t('projects.deleteConfirm'))) {
      this.send(this.workspace.deleteProject(this.project.id));
    }
  }

  close() {
    this.ui.projectDialog.set(null);
  }

  private send(request: Observable<unknown>) {
    this.saving.set(true);
    this.failed.set(false);
    request.subscribe({
      next: () => this.close(),
      error: () => {
        this.saving.set(false);
        this.failed.set(true);
      },
    });
  }
}
