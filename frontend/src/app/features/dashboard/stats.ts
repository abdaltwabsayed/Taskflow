import { addDays, toIso } from '../../core/dates';
import { Task } from '../../core/models';

/** The numbers at the top of the dashboard, calculated from the task list. */
export function calculateStats(tasks: Task[], today: string) {
  // The day each finished task was completed on, in the user's time zone
  const completedDays = tasks.flatMap((task) =>
    task.completedAt ? toIso(new Date(task.completedAt)) : [],
  );

  const dueToday = tasks.filter((task) => task.dueDate === today);
  const doneToday = dueToday.filter((task) => task.completedAt).length;

  const week = [6, 5, 4, 3, 2, 1, 0].map((daysAgo) => {
    const day = addDays(today, -daysAgo);
    return { day, count: completedDays.filter((completed) => completed === day).length };
  });

  const finishedWithDate = tasks.filter((task) => task.completedAt && task.dueDate);
  const onTime = finishedWithDate.filter(
    (task) => toIso(new Date(task.completedAt!)) <= task.dueDate!,
  ).length;

  return {
    dueToday: dueToday.length,
    doneToday,
    todayPercent: percent(doneToday, dueToday.length),
    streak: countStreak(new Set(completedDays), today),
    onTimePercent: finishedWithDate.length ? percent(onTime, finishedWithDate.length) : null,
    week,
    weekTotal: week.reduce((sum, { count }) => sum + count, 0),
  };
}

export function percent(part: number, total: number): number {
  return total ? Math.round((part / total) * 100) : 0;
}

/** Days in a row with a completed task. Today only counts once something is done. */
function countStreak(days: Set<string>, today: string): number {
  let day = days.has(today) ? today : addDays(today, -1);
  let streak = 0;
  while (days.has(day)) {
    streak++;
    day = addDays(day, -1);
  }
  return streak;
}
