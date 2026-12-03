import type { Task } from '../lib/api';

type Props = {
  task: Task;
  onToggle: (id: number, done: boolean) => void;
  onRemove: (id: number) => void;
};

export function TaskItem({ task, onToggle, onRemove }: Props) {
  return (
    <li className={`task-item${task.done ? ' is-done' : ''}`}>
      <label className="task-check">
        <input
          type="checkbox"
          checked={task.done}
          onChange={(event) => onToggle(task.id, event.target.checked)}
        />
        <span className="task-title">{task.title}</span>
      </label>
      <button
        className="task-remove"
        type="button"
        onClick={() => onRemove(task.id)}
        aria-label={`Delete ${task.title}`}
      >
        ×
      </button>
    </li>
  );
}
