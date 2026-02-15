import { useState, useEffect } from 'react';
import { Task, TaskInterval } from '../types';
import { calculateNextDueDate, completeTask } from '../lib/scheduler';

const STORAGE_KEY = 'dynamic_reminder_tasks';

export function useTasks() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    // Load from LocalStorage on mount
    useEffect(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            try {
                setTasks(JSON.parse(saved));
            } catch (e) {
                console.error('Failed to parse tasks', e);
            }
        }
        setIsLoaded(true);
    }, []);

    // Save to LocalStorage whenever tasks change
    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
        }
    }, [tasks, isLoaded]);

    const addTask = (title: string, interval: TaskInterval, color: string = '#007aff', labels: string[] = []) => {
        const newTask: Task = {
            id: crypto.randomUUID(),
            title,
            interval,
            color,
            labels,
            nextDueDate: calculateNextDueDate(new Date(), interval).toISOString(),
        };
        setTasks(prev => [...prev, newTask]);
    };

    const updateTask = (updatedTask: Task) => {
        setTasks(prev => prev.map(t => t.id === updatedTask.id ? updatedTask : t));
    };

    const markTaskCompleted = (taskId: string, date: Date) => {
        setTasks(prev => prev.map(t => {
            if (t.id !== taskId) return t;
            return completeTask(t, date);
        }));
    };

    const deleteTask = (taskId: string) => {
        setTasks(prev => prev.filter(t => t.id !== taskId));
    };

    return { tasks, addTask, updateTask, markTaskCompleted, deleteTask, isLoaded };
}
