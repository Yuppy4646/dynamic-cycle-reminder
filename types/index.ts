export type IntervalUnit = 'days' | 'weeks' | 'months' | 'years';

export interface TaskInterval {
    value: number;
    unit: IntervalUnit;
}

export interface ExecutionLog {
    id: string;
    taskId: string;
    completedAt: string; // ISO Date string
    notes?: string;
}

export interface Task {
    id: string;
    title: string;
    description?: string;
    interval: TaskInterval;
    lastCompletedAt?: string; // ISO Date string
    nextDueDate: string; // ISO Date string, calculated
    executionHistory?: string[]; // Array of ISO Date strings
    color?: string; // Hex code or CSS identifier
    labels?: string[]; // Array of label names
    isArchived?: boolean;
}
