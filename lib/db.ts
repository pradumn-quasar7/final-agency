import Database from "better-sqlite3";
import path from "path";
import fs from "fs";

// Ensure data directory exists
const dataDir = path.join(process.cwd(), "data");
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(dataDir, "tribehunt.db");

let db: Database.Database;

function getDb(): Database.Database {
  if (!db) {
    db = new Database(dbPath);
    db.pragma("journal_mode = WAL");
    db.pragma("foreign_keys = ON");
    initializeSchema(db);
  }
  return db;
}

function initializeSchema(database: Database.Database) {
  database.exec(`
    CREATE TABLE IF NOT EXISTS leads (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      instagram_handle TEXT,
      message TEXT,
      created_at TEXT DEFAULT (datetime('now')),
      source TEXT DEFAULT 'website'
    );
    
    CREATE INDEX IF NOT EXISTS idx_leads_email ON leads(email);
    CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads(created_at);
  `);
}

export interface Lead {
  id?: number;
  name: string;
  email: string;
  instagram_handle?: string;
  message?: string;
  created_at?: string;
  source?: string;
}

export function saveLead(lead: Lead): Lead {
  const db = getDb();
  const stmt = db.prepare(`
    INSERT INTO leads (name, email, instagram_handle, message, source)
    VALUES (@name, @email, @instagram_handle, @message, @source)
  `);
  const result = stmt.run({
    name: lead.name,
    email: lead.email,
    instagram_handle: lead.instagram_handle || null,
    message: lead.message || null,
    source: lead.source || "website",
  });
  return { ...lead, id: result.lastInsertRowid as number };
}

export function getAllLeads(): Lead[] {
  const db = getDb();
  return db
    .prepare("SELECT * FROM leads ORDER BY created_at DESC")
    .all() as Lead[];
}

export function getLeadCount(): number {
  const db = getDb();
  const result = db.prepare("SELECT COUNT(*) as count FROM leads").get() as {
    count: number;
  };
  return result.count;
}
