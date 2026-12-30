import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Task } from '../../core/models';
import { WorkspaceService } from '../../core/workspace.service';
import { Dashboard } from './dashboard';

describe('Dashboard', () => {
  it('shows today and overdue tasks, and every match when filtered', async () => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    });
    const workspace = TestBed.inject(WorkspaceService);
    workspace.today.set('2026-03-02');
    const base: Task = {
      id: '1', title: 'Today', notes: null, priority: 'NORMAL', category: 'Home', dueDate: '2026-03-02',
      dueTime: null, projectId: null, completedAt: null,
    };
    workspace.tasks.set([
      base,
      { ...base, id: '2', title: 'Overdue', dueDate: '2026-03-01' },
      { ...base, id: '3', title: 'Later', dueDate: '2026-03-09' },
      { ...base, id: '4', title: 'Old and done', dueDate: '2026-03-01', completedAt: '2026-03-01T10:00:00Z' },
    ]);

    const fixture = TestBed.createComponent(Dashboard);
    await fixture.whenStable();
    const rows = () => fixture.nativeElement.querySelectorAll('app-task-row').length;
    expect(rows()).toBe(2);

    fixture.componentRef.setInput('category', 'Home');
    await fixture.whenStable();
    expect(rows()).toBe(4);
  });
});
