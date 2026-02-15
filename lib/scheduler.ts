import { Task, TaskInterval } from '../types';

/**
 * Calculates the next due date based on the completion date (or start date) and the interval.
 * This is the core "Dynamic Scheduling" logic.
 */
export function calculateNextDueDate(baseDate: Date, interval: TaskInterval): Date {
    const nextDate = new Date(baseDate);

    switch (interval.unit) {
        case 'days':
            nextDate.setDate(nextDate.getDate() + interval.value);
            break;
        case 'weeks':
            nextDate.setDate(nextDate.getDate() + interval.value * 7);
            break;
        case 'months':
            nextDate.setMonth(nextDate.getMonth() + interval.value);
            break;
        case 'years':
            nextDate.setFullYear(nextDate.getFullYear() + interval.value);
            break;
    }

    return nextDate;
}

/**
 * Updates a task after completion.
 * Sets lastCompletedAt to the given date and recalculates nextDueDate.
 */
export function completeTask(task: Task, completionDate: Date = new Date()): Task {
    const nextDueDate = calculateNextDueDate(completionDate, task.interval);
    const history = task.executionHistory ? [...task.executionHistory, completionDate.toISOString()] : [completionDate.toISOString()];

    return {
        ...task,
        lastCompletedAt: completionDate.toISOString(),
        nextDueDate: nextDueDate.toISOString(),
        executionHistory: history,
    };
}

/**
 * Determines the urgency status of a task
 */
export type TaskStatus = 'ok' | 'soon' | 'overdue';

export function getTaskStatus(task: Task, today: Date = new Date()): TaskStatus {
    const dueDate = new Date(task.nextDueDate);
    const diffTime = dueDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); // Days until due

    if (diffDays < 0) return 'overdue';
    if (diffDays <= 7) return 'soon'; // Warn 1 week in advance
    return 'ok';
}
