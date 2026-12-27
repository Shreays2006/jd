import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const rawDbUrl = process.env.DATABASE_URL || './data/jdferrocast.db';
const cleanDbPath = rawDbUrl.startsWith('file:') ? rawDbUrl.slice(5) : rawDbUrl;
const resolvedDbPath = path.resolve(process.cwd(), cleanDbPath);

fs.mkdirSync(path.dirname(resolvedDbPath), { recursive: true });

export const db = new DatabaseSync(resolvedDbPath);

db.exec(`
  CREATE TABLE IF NOT EXISTS applications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    company TEXT NOT NULL,
    role TEXT NOT NULL,
    experience TEXT DEFAULT '',
    city TEXT DEFAULT '',
    cover_note TEXT DEFAULT '',
    resume_original_name TEXT NOT NULL,
    resume_stored_name TEXT NOT NULL,
    resume_mime TEXT NOT NULL,
    resume_size INTEGER NOT NULL,
    status TEXT NOT NULL DEFAULT 'Pending Review',
    hr_notes TEXT DEFAULT '',
    created_at TEXT NOT NULL
  );
`);

export const ALLOWED_STATUSES = [
  'Pending Review',
  'Shortlisted',
  'Validated / Interview',
  'Hired',
  'Rejected',
];

export const ALLOWED_COMPANIES = [
  'JD Ferrocast',
  'Lotus Engineering',
  'Hitech Engineering',
];

const mapRow = (row) => ({
  id: row.id,
  fullName: row.full_name,
  email: row.email,
  phone: row.phone,
  company: row.company,
  role: row.role,
  experience: row.experience || '',
  city: row.city || '',
  coverNote: row.cover_note || '',
  resumeOriginalName: row.resume_original_name,
  resumeStoredName: row.resume_stored_name,
  resumeMime: row.resume_mime,
  resumeSize: row.resume_size,
  status: row.status,
  hrNotes: row.hr_notes || '',
  createdAt: row.created_at,
});

export function insertApplication(data) {
  const stmt = db.prepare(`
    INSERT INTO applications (
      full_name, email, phone, company, role, experience, city, cover_note,
      resume_original_name, resume_stored_name, resume_mime, resume_size,
      status, hr_notes, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const createdAt = new Date().toISOString();
  const result = stmt.run(
    data.fullName,
    data.email,
    data.phone,
    data.company,
    data.role,
    data.experience || '',
    data.city || '',
    data.coverNote || '',
    data.resumeOriginalName,
    data.resumeStoredName,
    data.resumeMime,
    data.resumeSize,
    'Pending Review',
    '',
    createdAt
  );

  return getApplicationById(Number(result.lastInsertRowid));
}

export function getApplicationById(id) {
  const row = db.prepare('SELECT * FROM applications WHERE id = ?').get(id);
  return row ? mapRow(row) : null;
}

export function listApplications({ company, status, q } = {}) {
  const clauses = [];
  const params = [];

  if (company && company !== 'All') {
    clauses.push('company = ?');
    params.push(company);
  }
  if (status && status !== 'All') {
    clauses.push('status = ?');
    params.push(status);
  }
  if (q && q.trim()) {
    const like = `%${q.trim()}%`;
    clauses.push('(full_name LIKE ? OR email LIKE ? OR role LIKE ? OR phone LIKE ? OR city LIKE ?)');
    params.push(like, like, like, like, like);
  }

  const whereSql = clauses.length > 0 ? `WHERE ${clauses.join(' AND ')}` : '';
  const rows = db.prepare(`SELECT * FROM applications ${whereSql} ORDER BY datetime(created_at) DESC, id DESC`).all(...params);
  return rows.map(mapRow);
}

export function getApplicationStats() {
  const all = db.prepare('SELECT status FROM applications').all();
  const stats = {
    total: all.length,
    pending: 0,
    shortlistedOrValidated: 0,
    hired: 0,
    rejected: 0,
  };
  for (const row of all) {
    if (row.status === 'Pending Review') stats.pending += 1;
    else if (row.status === 'Shortlisted' || row.status === 'Validated / Interview') stats.shortlistedOrValidated += 1;
    else if (row.status === 'Hired') stats.hired += 1;
    else if (row.status === 'Rejected') stats.rejected += 1;
  }
  return stats;
}

export function updateApplicationStatus(id, { status, hrNotes }) {
  const existing = getApplicationById(id);
  if (!existing) return null;

  const nextStatus = status ?? existing.status;
  const nextNotes = hrNotes !== undefined ? hrNotes : existing.hrNotes;

  db.prepare('UPDATE applications SET status = ?, hr_notes = ? WHERE id = ?').run(nextStatus, nextNotes, id);
  return getApplicationById(id);
}

export function deleteApplication(id) {
  const existing = getApplicationById(id);
  if (!existing) return null;
  db.prepare('DELETE FROM applications WHERE id = ?').run(id);
  return existing;
}
