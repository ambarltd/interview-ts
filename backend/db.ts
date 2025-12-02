import sqlite3 from 'sqlite3';
import { open, type Database } from 'sqlite';

// Use verbose mode for better stack traces during development
sqlite3.verbose();

let dbInstance: Promise<Database<sqlite3.Database, sqlite3.Statement>> | null = null;

export async function getDb(): Promise<Database<sqlite3.Database, sqlite3.Statement>> {
  if (!dbInstance) {
    dbInstance = open({
      filename: 'app.db',
      driver: sqlite3.Database,
    });
  }
  return dbInstance;
}

export async function initSchema(): Promise<void> {
  const db = await getDb();
  await db.exec(`
    CREATE TABLE IF NOT EXISTS notes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      body TEXT NOT NULL,
      visible BOOLEAN NOT NULL DEFAULT TRUE,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);
}
