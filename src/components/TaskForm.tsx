import { useState, type FormEvent } from 'react';

type Props = {
  onAdd: (title: string) => Promise<void>;
};

export function TaskForm({ onAdd }: Props) {
  const [title, setTitle] = useState('');
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const value = title.trim();
    if (!value || saving) return;
    setSaving(true);
    try {
      await onAdd(value);
      setTitle('');
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        className="task-input"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        placeholder="What needs to get done?"
        aria-label="New task"
      />
      <button className="button" type="submit" disabled={!title.trim() || saving}>
        {saving ? 'Adding…' : 'Add task'}
      </button>
    </form>
  );
}
