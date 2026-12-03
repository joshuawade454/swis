import { useCallback, useEffect, useState } from 'react';
import { api, type Task } from '../lib/api';

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      setTasks(await api.list());
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load tasks');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const add = useCallback(async (title: string) => {
    const task = await api.create(title);
    setTasks((current) => [task, ...current]);
  }, []);

  const setDone = useCallback(async (id: number, done: boolean) => {
    const updated = await api.setDone(id, done);
    setTasks((current) => current.map((task) => (task.id === id ? updated : task)));
  }, []);

  const remove = useCallback(async (id: number) => {
    await api.remove(id);
    setTasks((current) => current.filter((task) => task.id !== id));
  }, []);

  return { tasks, loading, error, add, setDone, remove };
}
