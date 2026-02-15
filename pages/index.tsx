import type { NextPage } from 'next';
import Head from 'next/head';
import { useState, useMemo } from 'react';
import { useTasks } from '../hooks/useTasks';
import { CalendarGrid } from '../components/CalendarGrid';
import { TaskCard } from '../components/TaskCard';
import { TaskForm } from '../components/TaskForm';
import { Task } from '../types';
import { Plus } from 'lucide-react';

const Home: NextPage = () => {
  const { tasks, addTask, updateTask, markTaskCompleted, deleteTask, isLoaded } = useTasks();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | undefined>(undefined);

  // Sort tasks by next due date
  const sortedTasks = [...tasks].sort((a, b) =>
    new Date(a.nextDueDate).getTime() - new Date(b.nextDueDate).getTime()
  );

  // Extract all unique labels for suggestions
  const allLabels = useMemo(() => {
    const labels = new Set<string>();
    tasks.forEach(t => t.labels?.forEach(l => labels.add(l)));
    return Array.from(labels).sort();
  }, [tasks]);

  const handleComplete = (taskId: string) => {
    const dateStr = window.prompt("いつ完了しましたか？ (YYYY-MM-DD)", new Date().toISOString().split('T')[0]);
    if (dateStr) {
      const date = new Date(dateStr);
      if (!isNaN(date.getTime())) {
        markTaskCompleted(taskId, date);
      }
    }
  };

  const handleDelete = (taskId: string) => {
    if (window.confirm("本当にこのタスクを削除しますか？")) {
      deleteTask(taskId);
    }
  };

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setShowAddForm(true);
  };

  const handleCloseForm = () => {
    setShowAddForm(false);
    setEditingTask(undefined);
  };

  if (!isLoaded) return <div style={{ padding: '2rem' }}>読み込み中...</div>;

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem 1rem' }}>
      <Head>
        <title>Dynamic Cycle Reminder</title>
        <meta name="description" content="定期的なタスクを動的に管理" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
      </Head>

      <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 className="title-lg" style={{ marginBottom: '0.5rem' }}>サイクル管理</h1>
          <p style={{ margin: 0, opacity: 0.6 }}>定期的なメンテナンス周期を管理しましょう。</p>
        </div>
        <button
          className="btn btn-primary"
          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
          onClick={() => setShowAddForm(true)}
        >
          <Plus size={20} /> タスク追加
        </button>
      </header>

      {showAddForm && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ width: '100%', maxWidth: '500px' }}>
            <TaskForm
              initialTask={editingTask}
              existingLabels={allLabels}
              onAdd={addTask}
              onUpdate={updateTask}
              onCancel={handleCloseForm}
            />
          </div>
        </div>
      )}

      <div className="responsive-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '2rem' }}>

        {/* Main Content: Calendar */}
        <section>
          <CalendarGrid
            tasks={tasks}
            currentDate={currentDate}
            onDateChange={setCurrentDate}
          />
        </section>

        {/* Sidebar: Upcoming Tasks */}
        <aside>
          <div className="glass-panel" style={{ padding: '1.5rem', height: '100%' }}>
            <h2 style={{ fontSize: '1.25rem', marginTop: 0, marginBottom: '1rem' }}>今後の予定</h2>

            {sortedTasks.length === 0 ? (
              <p style={{ opacity: 0.5, textAlign: 'center', marginTop: '2rem' }}>タスクがありません。</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {sortedTasks.map(task => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onComplete={handleComplete}
                    onDelete={handleDelete}
                    onEdit={handleEdit}
                  />
                ))}
              </div>
            )}
          </div>
        </aside>

      </div>
    </div>
  );
};

export default Home;
