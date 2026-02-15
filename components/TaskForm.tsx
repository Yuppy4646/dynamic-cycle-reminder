import React, { useState, useEffect } from 'react';
import { Task, TaskInterval, IntervalUnit } from '../types';
import { X } from 'lucide-react';

interface TaskFormProps {
    initialTask?: Task;
    existingLabels: string[];
    onAdd: (title: string, interval: TaskInterval, color: string, labels: string[]) => void;
    onUpdate?: (task: Task) => void;
    onCancel: () => void;
}

const COLORS = [
    '#007aff', // Blue
    '#34c759', // Green
    '#ff9500', // Orange
    '#ff3b30', // Red
    '#af52de', // Purple
    '#5856d6', // Indigo
    '#ff2d55', // Pink
    '#a2845e', // Brown
];

export const TaskForm: React.FC<TaskFormProps> = ({ initialTask, existingLabels, onAdd, onUpdate, onCancel }) => {
    const [title, setTitle] = useState(initialTask?.title || '');
    const [intervalValue, setIntervalValue] = useState(initialTask?.interval.value || 1);
    const [intervalUnit, setIntervalUnit] = useState<IntervalUnit>(initialTask?.interval.unit || 'months');
    const [color, setColor] = useState(initialTask?.color || COLORS[0]);
    const [selectedLabels, setSelectedLabels] = useState<string[]>(initialTask?.labels || []);
    const [labelInput, setLabelInput] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim()) return;

        if (initialTask && onUpdate) {
            onUpdate({
                ...initialTask,
                title,
                interval: { value: intervalValue, unit: intervalUnit },
                color,
                labels: selectedLabels
            });
        } else {
            onAdd(title, { value: intervalValue, unit: intervalUnit }, color, selectedLabels);
        }

        // Clear form if adding, but if editing we might just want to close
        if (!initialTask) {
            setTitle('');
            setLabelInput('');
            setSelectedLabels([]);
        }
        onCancel();
    };

    const addLabel = () => {
        const trimmed = labelInput.trim();
        if (trimmed && !selectedLabels.includes(trimmed)) {
            setSelectedLabels([...selectedLabels, trimmed]);
        }
        setLabelInput('');
    };

    const toggleLabel = (label: string) => {
        if (selectedLabels.includes(label)) {
            setSelectedLabels(selectedLabels.filter(l => l !== label));
        } else {
            setSelectedLabels([...selectedLabels, label]);
        }
    };

    return (
        <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
            <h3 style={{ marginTop: 0 }}>{initialTask ? 'タスクを編集' : '新しいサイクルを追加'}</h3>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>タスク名</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="例: オイル交換"
                        style={{
                            width: '100%',
                            padding: '0.75rem',
                            borderRadius: '8px',
                            border: '1px solid #ccc',
                            fontSize: '1rem'
                        }}
                        required
                    />
                </div>

                <div style={{ display: 'flex', gap: '1rem' }}>
                    <div style={{ flex: 1 }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>周期 (数値)</label>
                        <input
                            type="number"
                            min="1"
                            value={intervalValue}
                            onChange={(e) => setIntervalValue(Number(e.target.value))}
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                borderRadius: '8px',
                                border: '1px solid #ccc',
                                fontSize: '1rem'
                            }}
                        />
                    </div>
                    <div style={{ flex: 1 }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>単位</label>
                        <select
                            value={intervalUnit}
                            onChange={(e) => setIntervalUnit(e.target.value as IntervalUnit)}
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                borderRadius: '8px',
                                border: '1px solid #ccc',
                                fontSize: '1rem',
                                background: 'white'
                            }}
                        >
                            <option value="days">日</option>
                            <option value="weeks">週間</option>
                            <option value="months">ヶ月</option>
                            <option value="years">年</option>
                        </select>
                    </div>
                </div>

                {/* Color Picker */}
                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>カラー</label>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        {COLORS.map(c => (
                            <div
                                key={c}
                                onClick={() => setColor(c)}
                                style={{
                                    width: '32px',
                                    height: '32px',
                                    borderRadius: '50%',
                                    background: c,
                                    cursor: 'pointer',
                                    border: color === c ? '3px solid rgba(0,0,0,0.5)' : '2px solid transparent',
                                    transform: color === c ? 'scale(1.1)' : 'scale(1)',
                                    transition: 'all 0.2s'
                                }}
                            />
                        ))}
                    </div>
                </div>

                {/* Label Management */}
                <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>ラベル</label>

                    {/* Selected Tags Display */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
                        {selectedLabels.map(label => (
                            <span
                                key={label}
                                onClick={() => toggleLabel(label)}
                                style={{
                                    fontSize: '0.8rem',
                                    padding: '4px 8px',
                                    borderRadius: '12px',
                                    cursor: 'pointer',
                                    background: 'var(--primary)',
                                    color: 'white',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '4px'
                                }}
                            >
                                {label} <X size={12} />
                            </span>
                        ))}
                    </div>

                    <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                        <input
                            type="text"
                            value={labelInput}
                            onChange={(e) => setLabelInput(e.target.value)}
                            placeholder="新しいラベル"
                            style={{
                                flex: 1,
                                padding: '0.5rem',
                                borderRadius: '8px',
                                border: '1px solid #ccc'
                            }}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
                                    e.preventDefault();
                                    addLabel();
                                }
                            }}
                        />
                        <button type="button" onClick={addLabel} className="btn" style={{ background: '#eee' }}>追加</button>
                    </div>

                    {/* Suggested Labels (Existing, excluding already selected) */}
                    {existingLabels.filter(l => !selectedLabels.includes(l)).length > 0 && (
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
                            <small style={{ width: '100%', color: '#666' }}>候補:</small>
                            {existingLabels.filter(l => !selectedLabels.includes(l)).map(label => (
                                <span
                                    key={label}
                                    onClick={() => toggleLabel(label)}
                                    style={{
                                        fontSize: '0.8rem',
                                        padding: '2px 8px',
                                        borderRadius: '12px',
                                        cursor: 'pointer',
                                        background: '#eee',
                                        color: '#333'
                                    }}
                                >
                                    + {label}
                                </span>
                            ))}
                        </div>
                    )}
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                    <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>{initialTask ? '更新' : '追加'}</button>
                    <button type="button" onClick={onCancel} className="btn" style={{ background: '#eee', flex: 1 }}>キャンセル</button>
                </div>
            </form>
        </div>
    );
};
