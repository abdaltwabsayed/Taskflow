import { Task } from '../../core/models';
import { calculateStats } from './stats';

function task(dueDate: string | null, completedOn?: string): Task {
  return {
    id: '1', title: 'Test', notes: null, priority: 'NORMAL', category: null, dueTime: null, projectId: null,
    dueDate,
    // Noon in local time, so the test works in every time zone
    completedAt: completedOn ? new Date(`${completedOn}T12:00:00`).toISOString() : null,
  };
}

describe('calculateStats', () => {
  const today = '2026-03-02';

  it('handles an empty workspace', () => {
    const stats = calculateStats([], today);
    expect(stats).toMatchObject({ dueToday: 0, todayPercent: 0, streak: 0, onTimePercent: null, weekTotal: 0 });
  });

  it('counts the tasks that are done today', () => {
    const stats = calculateStats([task(today, today), task(today), task(today), task('2026-03-05')], today);
    expect(stats).toMatchObject({ dueToday: 3, doneToday: 1, todayPercent: 33 });
  });

  it('counts a streak across months, and keeps it until today is over', () => {
    const tasks = [task(null, '2026-03-01'), task(null, '2026-02-28'), task(null, '2026-02-26')];
    expect(calculateStats(tasks, today).streak).toBe(2);
    expect(calculateStats([...tasks, task(null, today)], today).streak).toBe(3);
  });

  it('compares the completion day with the due date', () => {
    const tasks = [task('2026-03-01', '2026-03-01'), task('2026-02-20', '2026-03-01')];
    expect(calculateStats(tasks, today)).toMatchObject({ onTimePercent: 50, weekTotal: 2 });
  });
});
