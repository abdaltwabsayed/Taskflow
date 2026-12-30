import { Component, ElementRef, afterNextRender, inject, signal, viewChild } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Observable } from 'rxjs';
import { I18nService } from '../core/i18n/i18n.service';
import { PRIORITIES } from '../core/models';
import { UiService } from '../core/ui.service';
import { WorkspaceService } from '../core/workspace.service';

/** The form for a new task, and for editing one. */
@Component({
  selector: 'app-task-dialog',
  imports: [ReactiveFormsModule],
  templateUrl: './task-dialog.html',
})
export class TaskDialog {
  protected i18n = inject(I18nService);
  protected workspace = inject(WorkspaceService);
  private ui = inject(UiService);
  private dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  private options = this.ui.taskDialog();
  protected task = this.options?.task;
  protected priorities = PRIORITIES;
  protected saving = signal(false);
  protected failed = signal(false);

  protected form = inject(FormBuilder).nonNullable.group({
    title: [this.task?.title ?? '', [Validators.required, Validators.pattern(/\S/)]],
    notes: [this.task?.notes ?? ''],
    priority: [this.task?.priority ?? 'NORMAL'],
    category: [this.task?.category ?? ''],
    projectId: [this.task ? this.task.projectId : (this.options?.projectId ?? null)],
    dueDate: [this.task ? this.task.dueDate : (this.options?.dueDate ?? this.workspace.today())],
    dueTime: [this.task?.dueTime?.slice(0, 5) ?? ''],
  });

  constructor() {
    // showModal() gives us the dark backdrop, the Escape key and keyboard focus for free.
    afterNextRender(() => this.dialog().nativeElement.showModal());
  }

  save() {
    if (this.form.invalid) return this.form.markAllAsTouched();

    const value = this.form.getRawValue();
    const input = {
      ...value,
      notes: value.notes.trim() || null,
      category: value.category.trim() || null,
      dueDate: value.dueDate || null,
      // A time makes no sense without a date
      dueTime: (value.dueDate && value.dueTime) || null,
    };
    this.send(this.workspace.saveTask(input, this.task?.id));
  }

  remove() {
    if (this.task) this.send(this.workspace.deleteTask(this.task.id));
  }

  close() {
    this.ui.taskDialog.set(null);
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
