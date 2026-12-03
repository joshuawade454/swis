import Database from 'better-sqlite3';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';

const dataDir = process.env.DATA_DIR || join(process.cwd(), 'data');
mkdirSync(dataDir, { recursive: true });

export const db = new Database(join(dataDir, 'app.db'));
db.pragma('journal_mode = WAL');

db.exec(`
  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    done INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )
`);

export type TaskRow = {
  id: number;
  title: string;
  done: number;
  created_at: string;
};

export type Task = {
  id: number;
  title: string;
  done: boolean;
  created_at: string;
};

export const toTask = (row: TaskRow): Task => ({
  id: row.id,
  title: row.title,
  done: row.done === 1,
  created_at: row.created_at,
});
