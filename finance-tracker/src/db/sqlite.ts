import * as SQLite from 'expo-sqlite';

let db: SQLite.SQLiteDatabase | null = null;

export async function getDb(): Promise<SQLite.SQLiteDatabase> {
  if (db) return db;
  db = await SQLite.openDatabaseAsync('finance.db');
  await initializeSchema(db);
  return db;
}

async function initializeSchema(database: SQLite.SQLiteDatabase): Promise<void> {
  await database.execAsync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS accounts (
      id INTEGER PRIMARY KEY NOT NULL,
      name TEXT NOT NULL,
      type TEXT NOT NULL,
      currency TEXT NOT NULL,
      createdAt INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS transactions (
      id INTEGER PRIMARY KEY NOT NULL,
      accountId INTEGER NOT NULL,
      date INTEGER NOT NULL,
      amount REAL NOT NULL,
      category TEXT NOT NULL,
      description TEXT,
      type TEXT NOT NULL,
      tag TEXT,
      createdAt INTEGER NOT NULL,
      FOREIGN KEY(accountId) REFERENCES accounts(id)
    );
    CREATE TABLE IF NOT EXISTS securities (
      id INTEGER PRIMARY KEY NOT NULL,
      symbol TEXT NOT NULL,
      name TEXT NOT NULL,
      type TEXT NOT NULL,
      currency TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY NOT NULL,
      securityId INTEGER NOT NULL,
      accountId INTEGER NOT NULL,
      date INTEGER NOT NULL,
      quantity REAL NOT NULL,
      price REAL NOT NULL,
      fee REAL NOT NULL,
      FOREIGN KEY(securityId) REFERENCES securities(id),
      FOREIGN KEY(accountId) REFERENCES accounts(id)
    );
    CREATE TABLE IF NOT EXISTS dividends (
      id INTEGER PRIMARY KEY NOT NULL,
      securityId INTEGER NOT NULL,
      accountId INTEGER NOT NULL,
      date INTEGER NOT NULL,
      amount REAL NOT NULL,
      FOREIGN KEY(securityId) REFERENCES securities(id),
      FOREIGN KEY(accountId) REFERENCES accounts(id)
    );
  `);
}

export async function run(query: string, params: any[] = []): Promise<void> {
  const database = await getDb();
  await database.runAsync(query, params);
}

export async function all<T = any>(query: string, params: any[] = []): Promise<T[]> {
  const database = await getDb();
  return database.getAllAsync<T>(query, params);
}

export async function get<T = any>(query: string, params: any[] = []): Promise<T | null> {
  const database = await getDb();
  const result = await database.getFirstAsync<T>(query, params);
  return result ?? null;
}