import React from 'react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, isToday, addMonths, subMonths } from 'date-fns';
import { Task } from '../types';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface CalendarGridProps {
    tasks: Task[];
    currentDate: Date;
    onDateChange: (date: Date) => void;
}

export const CalendarGrid: React.FC<CalendarGridProps> = ({ tasks, currentDate, onDateChange }) => {
    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(currentDate);
    const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });

    // Simple key navigation
    const prevMonth = () => onDateChange(subMonths(currentDate, 1));
    const nextMonth = () => onDateChange(addMonths(currentDate, 1));

    return (
        <div className="glass-panel" style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h2 className="title-lg" style={{ margin: 0 }}>
                    {currentDate.getFullYear()}年 {currentDate.getMonth() + 1}月
                </h2>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button onClick={prevMonth} className="btn" style={{ background: 'rgba(255,255,255,0.5)' }}>
                        <ChevronLeft size={20} />
                    </button>
                    <button onClick={nextMonth} className="btn" style={{ background: 'rgba(255,255,255,0.5)' }}>
                        <ChevronRight size={20} />
                    </button>
                </div>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(7, 1fr)',
                gap: '0.5rem',
                textAlign: 'center'
            }}>
                {/* Weekday headers */}
                {['日', '月', '火', '水', '木', '金', '土'].map(day => (
                    <div key={day} style={{ fontWeight: 'bold', fontSize: '0.8rem', opacity: 0.6, paddingBottom: '0.5rem' }}>
                        {day}
                    </div>
                ))}

                {/* Days */}
                {daysInMonth.map((day) => {
                    // Find tasks due on this day
                    const dueTasks = tasks.filter(t => isSameDay(new Date(t.nextDueDate), day));

                    // Find tasks completed on this day (History)
                    const doneTasks = tasks.filter(t =>
                        t.executionHistory?.some(dateStr => isSameDay(new Date(dateStr), day))
                    );

                    const isCurrentMonth = isSameMonth(day, currentDate);
                    const isTodayDate = isToday(day);

                    return (
                        <div
                            key={day.toISOString()}
                            style={{
                                minHeight: '80px',
                                padding: '0.25rem',
                                borderRadius: '8px',
                                background: isTodayDate ? 'rgba(0,122,255,0.1)' : 'rgba(255,255,255,0.3)',
                                border: isTodayDate ? '1px solid var(--primary)' : '1px solid transparent',
                                opacity: isCurrentMonth ? 1 : 0.5,
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center'
                            }}
                        >
                            <span style={{
                                fontSize: '0.8rem',
                                fontWeight: isTodayDate ? 'bold' : 'normal',
                                marginBottom: '0.25rem',
                                display: 'block',
                                width: '24px',
                                height: '24px',
                                lineHeight: '24px',
                                borderRadius: '50%',
                                background: isTodayDate ? 'var(--primary)' : 'transparent',
                                color: isTodayDate ? 'white' : 'inherit'
                            }}>
                                {format(day, 'd')}
                            </span>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', width: '100%' }}>
                                {/* Done Markers */}
                                {doneTasks.map(task => (
                                    <div
                                        key={`done-${task.id}-${day.toISOString()}`}
                                        style={{
                                            fontSize: '0.6rem',
                                            background: task.color || '#34c759', // Use task color
                                            color: 'white',
                                            padding: '2px 4px',
                                            borderRadius: '4px',
                                            whiteSpace: 'nowrap',
                                            overflow: 'hidden',
                                            textOverflow: 'ellipsis',
                                            opacity: 0.8
                                        }}
                                        title={`完了: ${task.title}`}
                                    >
                                        ✓ {task.title}
                                    </div>
                                ))}

                                {/* Due Markers */}
                                {dueTasks.map(task => (
                                    <div
                                        key={`due-${task.id}-${day.toISOString()}`}
                                        style={{
                                            fontSize: '0.6rem',
                                            background: task.color || 'var(--status-soon)', // Use task color
                                            color: 'white',
                                            padding: '2px 4px',
                                            borderRadius: '4px',
                                            whiteSpace: 'nowrap',
                                            overflow: 'hidden',
                                            textOverflow: 'ellipsis'
                                        }}
                                        title={`予定: ${task.title}`}
                                    >
                                        {task.title}
                                    </div>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
