import React from 'react';
import { Task } from '../types';
import { getTaskStatus as calcStatus } from '../lib/scheduler';
import { formatDistanceToNow, format } from 'date-fns';
import { CheckCircle, Clock, AlertCircle } from 'lucide-react';

interface TaskCardProps {
    task: Task;
    onComplete: (id: string) => void;
    onDelete: (id: string) => void;
    onEdit: (task: Task) => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({ task, onComplete, onDelete, onEdit }) => {
    const status = calcStatus(task);
    const statusIcons = {
        ok: <CheckCircle size={10} color='currentColor' />,
        soon: <Clock size={20} color='currentColor' />,
        overdue: <AlertCircle size={20} color='currentColor' />,
    };

    const displayColor = task.color || 'var(--primary)';

    return (
        <div className="glass-panel" style={{
            padding: '1.5rem',
            marginBottom: '1rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderLeft: `5px solid ${displayColor}`
        }}>
            <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: displayColor }}>
                    {statusIcons[status]}
                    <h3 style={{ margin: 0, fontSize: '1.25rem', color: 'var(--foreground)' }}>{task.title}</h3>
                </div>

                {/* Labels */}
                {task.labels && task.labels.length > 0 && (
                    <div style={{ display: 'flex', gap: '0.25rem', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
                        {task.labels.map(label => (
                            <span key={label} style={{ fontSize: '0.7rem', padding: '2px 8px', borderRadius: '10px', background: '#f0f0f0', color: '#555', border: '1px solid #e0e0e0' }}>
                                {label}
                            </span>
                        ))}
                    </div>
                )}

                <p style={{ margin: 0, color: '#666', fontSize: '0.9rem' }}>
                    次回: {format(new Date(task.nextDueDate), 'yyyy/MM/dd')}
                    {' '}({formatDistanceToNow(new Date(task.nextDueDate), { addSuffix: true }).replace('about ', '').replace('in ', '').replace('months', 'ヶ月').replace('days', '日').replace('years', '年').replace('ago', '前')})
                </p>
                <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.8rem', opacity: 0.7 }}>
                    周期: {task.interval.value} {task.interval.unit
                        .replace('days', '日')
                        .replace('weeks', '週間')
                        .replace('months', 'ヶ月')
                        .replace('years', '年')
                    }
                </p>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', flexDirection: 'column' }}>
                <button
                    onClick={() => onComplete(task.id)}
                    className="btn btn-primary"
                    style={{ background: displayColor, border: 'none' }}
                >
                    完了
                </button>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                        onClick={() => onEdit(task)}
                        className="btn"
                        style={{ background: 'rgba(0,0,0,0.05)', fontSize: '0.8rem', flex: 1 }}
                    >
                        編集
                    </button>
                    <button
                        onClick={() => onDelete(task.id)}
                        className="btn"
                        style={{ background: 'rgba(0,0,0,0.05)', color: '#ff3b30', fontSize: '0.8rem', flex: 1 }}
                    >
                        削除
                    </button>
                </div>
            </div>
        </div>
    );
};
