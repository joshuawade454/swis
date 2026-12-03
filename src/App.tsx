import { TaskForm } from './components/TaskForm';
import { TaskItem } from './components/TaskItem';
import { useTasks } from './hooks/useTasks';

export default function App() {
  const { tasks, loading, error, add, setDone, remove } = useTasks();
  const remaining = tasks.filter((task) => !task.done).length;

  return (
    <main className="page">
      <section className="card">
        <header className="card-header">
          <p className="eyebrow">Swis</p>
          <h1>Today</h1>
          <p className="subtitle">
            {loading
              ? 'Loading your tasks…'
              : remaining === 0
                ? 'All clear — nothing left to do.'
                : `${remaining} ${remaining === 1 ? 'task' : 'tasks'} left`}
          </p>
        </header>

        <TaskForm onAdd={add} />

        {error && <p className="error">{error}</p>}

        <ul className="task-list">
          {!loading && tasks.length === 0 && (
            <li className="empty">No tasks yet. Add your first one above.</li>
          )}
          {tasks.map((task) => (
            <TaskItem key={task.id} task={task} onToggle={setDone} onRemove={remove} />
          ))}
        </ul>
      </section>
    </main>
  );
}
