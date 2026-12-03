import express from 'express';
import { db, toTask, type TaskRow } from './db.ts';

const app = express();
const port = Number(process.env.PORT || 8000);

app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/tasks', (_req, res) => {
  const rows = db
    .prepare('SELECT id, title, done, created_at FROM tasks ORDER BY done ASC, id DESC')
    .all() as TaskRow[];
  res.json(rows.map(toTask));
});

app.post('/api/tasks', (req, res) => {
  const title = typeof req.body?.title === 'string' ? req.body.title.trim() : '';
  if (!title) {
    res.status(400).json({ error: 'title is required' });
    return;
  }
  const row = db
    .prepare('INSERT INTO tasks (title) VALUES (?) RETURNING id, title, done, created_at')
    .get(title) as TaskRow;
  res.status(201).json(toTask(row));
});

app.patch('/api/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  const done = req.body?.done;
  if (!Number.isInteger(id) || typeof done !== 'boolean') {
    res.status(400).json({ error: 'invalid task update' });
    return;
  }
  const row = db
    .prepare('UPDATE tasks SET done = ? WHERE id = ? RETURNING id, title, done, created_at')
    .get(done ? 1 : 0, id) as TaskRow | undefined;
  if (!row) {
    res.status(404).json({ error: 'task not found' });
    return;
  }
  res.json(toTask(row));
});

app.delete('/api/tasks/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    res.status(400).json({ error: 'invalid task id' });
    return;
  }
  const result = db.prepare('DELETE FROM tasks WHERE id = ?').run(id);
  if (result.changes === 0) {
    res.status(404).json({ error: 'task not found' });
    return;
  }
  res.status(204).end();
});

app.listen(port, '0.0.0.0', () => {
  console.log(`API listening on http://0.0.0.0:${port}`);
});
