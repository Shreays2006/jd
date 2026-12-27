import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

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

function resolvePostgresUrl() {
  const directCandidates = [
    process.env.POSTGRES_URL,
    process.env.POSTGRES_URL_NON_POOLING,
    process.env.DATABASE_URL_UNPOOLED,
    process.env.DATABASE_URL,
  ];
  for (const val of directCandidates) {
    if (val && /^postgres(ql)?:\/\//i.test(val.trim())) {
      return val.trim();
    }
  }
  for (const [key, val] of Object.entries(process.env)) {
    if (
      /(POSTGRES_URL|DATABASE_URL)/i.test(key) &&
      typeof val === 'string' &&
      /^postgres(ql)?:\/\//i.test(val.trim())
    ) {
      return val.trim();
    }
  }
  return '';
}

const postgresUrl = resolvePostgresUrl();

const isVercel = Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);

export const STORAGE_MODE = postgresUrl
  ? 'postgres'
  : isVercel
    ? 'serverless-tmp'
    : 'local-sqlite';

const mapRow = (row) => ({
  id: Number(row.id),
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
  resumeSize: Number(row.resume_size),
  status: row.status,
  hrNotes: row.hr_notes || '',
  createdAt: row.created_at,
});

// ============================================================================
// DRIVER 1: POSTGRESQL (Persistent Production DB on Vercel / Neon / Supabase)
// ============================================================================
let pgPool = null;
let pgInitPromise = null;

async function getPgPool() {
  if (!pgPool) {
    const { Pool } = await import('pg');
    const needsSsl =
      !/localhost|127\.0\.0\.1/i.test(postgresUrl) && !/sslmode=disable/i.test(postgresUrl);
    pgPool = new Pool({
      connectionString: postgresUrl,
      ssl: needsSsl ? { rejectUnauthorized: false } : undefined,
      max: 5,
    });
  }
  if (!pgInitPromise) {
    pgInitPromise = pgPool.query(`
      CREATE TABLE IF NOT EXISTS applications (
        id SERIAL PRIMARY KEY,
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
        resume_data BYTEA,
        status TEXT NOT NULL DEFAULT 'Pending Review',
        hr_notes TEXT DEFAULT '',
        created_at TEXT NOT NULL
      );
    `);
  }
  await pgInitPromise;
  return pgPool;
}

// ============================================================================
// DRIVER 2: LOCAL SQLITE (node:sqlite) OR SAFE JSON FALLBACK (/tmp on Vercel)
// ============================================================================
let sqliteDb = null;
let sqliteUnavailable = false;

const baseLocalDir = isVercel ? path.join(os.tmpdir(), 'jd-ferrocast') : process.cwd();
export const RESUMES_DIR = path.resolve(baseLocalDir, 'uploads', 'resumes');
const jsonFallbackPath = path.resolve(baseLocalDir, 'data', 'applications-fallback.json');

function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

async function getSqliteDb() {
  if (sqliteDb) return sqliteDb;
  if (sqliteUnavailable) return null;

  try {
    const { DatabaseSync } = await import('node:sqlite');
    const rawDbUrl = process.env.DATABASE_URL || './data/jdferrocast.db';
    const cleanDbPath =
      rawDbUrl.startsWith('file:') ? rawDbUrl.slice(5) : rawDbUrl;
    const resolvedDbPath = isVercel
      ? path.resolve(baseLocalDir, 'data', 'jdferrocast.db')
      : path.resolve(process.cwd(), cleanDbPath);

    ensureDir(path.dirname(resolvedDbPath));
    sqliteDb = new DatabaseSync(resolvedDbPath);
    sqliteDb.exec(`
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
    return sqliteDb;
  } catch (err) {
    console.warn('[DB] node:sqlite unavailable, using JSON file store:', err?.message || err);
    sqliteUnavailable = true;
    return null;
  }
}

function readJsonStore() {
  try {
    if (!fs.existsSync(jsonFallbackPath)) return { nextId: 1, rows: [] };
    return JSON.parse(fs.readFileSync(jsonFallbackPath, 'utf8'));
  } catch {
    return { nextId: 1, rows: [] };
  }
}

function writeJsonStore(store) {
  ensureDir(path.dirname(jsonFallbackPath));
  fs.writeFileSync(jsonFallbackPath, JSON.stringify(store, null, 2));
}

// ============================================================================
// UNIFIED ASYNC CRUD API
// ============================================================================
export async function insertApplication(data) {
  const createdAt = new Date().toISOString();

  if (postgresUrl) {
    const pool = await getPgPool();
    const res = await pool.query(
      `INSERT INTO applications (
        full_name, email, phone, company, role, experience, city, cover_note,
        resume_original_name, resume_stored_name, resume_mime, resume_size, resume_data,
        status, hr_notes, created_at
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16)
      RETURNING id, full_name, email, phone, company, role, experience, city, cover_note,
        resume_original_name, resume_stored_name, resume_mime, resume_size, status, hr_notes, created_at`,
      [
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
        data.resumeBuffer || null,
        'Pending Review',
        '',
        createdAt,
      ]
    );
    return mapRow(res.rows[0]);
  }

  // Persist resume file to disk (local ./uploads/resumes or Vercel /tmp/jd-ferrocast/uploads/resumes)
  if (data.resumeBuffer) {
    ensureDir(RESUMES_DIR);
    fs.writeFileSync(path.join(RESUMES_DIR, path.basename(data.resumeStoredName)), data.resumeBuffer);
  }

  const db = await getSqliteDb();
  if (db) {
    const stmt = db.prepare(`
      INSERT INTO applications (
        full_name, email, phone, company, role, experience, city, cover_note,
        resume_original_name, resume_stored_name, resume_mime, resume_size,
        status, hr_notes, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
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

  const store = readJsonStore();
  const row = {
    id: store.nextId++,
    full_name: data.fullName,
    email: data.email,
    phone: data.phone,
    company: data.company,
    role: data.role,
    experience: data.experience || '',
    city: data.city || '',
    cover_note: data.coverNote || '',
    resume_original_name: data.resumeOriginalName,
    resume_stored_name: data.resumeStoredName,
    resume_mime: data.resumeMime,
    resume_size: data.resumeSize,
    status: 'Pending Review',
    hr_notes: '',
    created_at: createdAt,
  };
  store.rows.unshift(row);
  writeJsonStore(store);
  return mapRow(row);
}

export async function getApplicationById(id) {
  if (postgresUrl) {
    const pool = await getPgPool();
    const res = await pool.query(
      `SELECT id, full_name, email, phone, company, role, experience, city, cover_note,
        resume_original_name, resume_stored_name, resume_mime, resume_size, status, hr_notes, created_at
       FROM applications WHERE id = $1`,
      [id]
    );
    return res.rows[0] ? mapRow(res.rows[0]) : null;
  }

  const db = await getSqliteDb();
  if (db) {
    const row = db.prepare('SELECT * FROM applications WHERE id = ?').get(id);
    return row ? mapRow(row) : null;
  }

  const store = readJsonStore();
  const row = store.rows.find((r) => Number(r.id) === Number(id));
  return row ? mapRow(row) : null;
}

export async function getApplicationResume(id) {
  if (postgresUrl) {
    const pool = await getPgPool();
    const res = await pool.query(
      `SELECT resume_original_name, resume_mime, resume_data FROM applications WHERE id = $1`,
      [id]
    );
    const row = res.rows[0];
    if (!row || !row.resume_data) return null;
    return {
      originalName: row.resume_original_name,
      mime: row.resume_mime,
      buffer: Buffer.isBuffer(row.resume_data) ? row.resume_data : Buffer.from(row.resume_data),
    };
  }

  const record = await getApplicationById(id);
  if (!record) return null;
  const filePath = path.join(RESUMES_DIR, path.basename(record.resumeStoredName));
  if (!fs.existsSync(filePath)) return null;
  return {
    originalName: record.resumeOriginalName,
    mime: record.resumeMime,
    buffer: fs.readFileSync(filePath),
  };
}

export async function listApplications({ company, status, q } = {}) {
  if (postgresUrl) {
    const pool = await getPgPool();
    const clauses = [];
    const params = [];

    if (company && company !== 'All') {
      params.push(company);
      clauses.push(`company = $${params.length}`);
    }
    if (status && status !== 'All') {
      params.push(status);
      clauses.push(`status = $${params.length}`);
    }
    if (q && q.trim()) {
      params.push(`%${q.trim()}%`);
      const p = `$${params.length}`;
      clauses.push(`(full_name ILIKE ${p} OR email ILIKE ${p} OR role ILIKE ${p} OR phone ILIKE ${p} OR city ILIKE ${p})`);
    }

    const whereSql = clauses.length > 0 ? `WHERE ${clauses.join(' AND ')}` : '';
    const res = await pool.query(
      `SELECT id, full_name, email, phone, company, role, experience, city, cover_note,
        resume_original_name, resume_stored_name, resume_mime, resume_size, status, hr_notes, created_at
       FROM applications ${whereSql} ORDER BY created_at DESC, id DESC`,
      params
    );
    return res.rows.map(mapRow);
  }

  const db = await getSqliteDb();
  if (db) {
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
    const rows = db
      .prepare(`SELECT * FROM applications ${whereSql} ORDER BY datetime(created_at) DESC, id DESC`)
      .all(...params);
    return rows.map(mapRow);
  }

  const store = readJsonStore();
  return store.rows
    .filter((row) => {
      if (company && company !== 'All' && row.company !== company) return false;
      if (status && status !== 'All' && row.status !== status) return false;
      if (q && q.trim()) {
        const needle = q.trim().toLowerCase();
        const hay = `${row.full_name} ${row.email} ${row.role} ${row.phone} ${row.city}`.toLowerCase();
        if (!hay.includes(needle)) return false;
      }
      return true;
    })
    .map(mapRow);
}

export async function getApplicationStats() {
  let rows = [];
  if (postgresUrl) {
    const pool = await getPgPool();
    const res = await pool.query('SELECT status FROM applications');
    rows = res.rows;
  } else {
    const db = await getSqliteDb();
    if (db) {
      rows = db.prepare('SELECT status FROM applications').all();
    } else {
      rows = readJsonStore().rows;
    }
  }

  const stats = {
    total: rows.length,
    pending: 0,
    shortlistedOrValidated: 0,
    hired: 0,
    rejected: 0,
  };
  for (const row of rows) {
    if (row.status === 'Pending Review') stats.pending += 1;
    else if (row.status === 'Shortlisted' || row.status === 'Validated / Interview') stats.shortlistedOrValidated += 1;
    else if (row.status === 'Hired') stats.hired += 1;
    else if (row.status === 'Rejected') stats.rejected += 1;
  }
  return stats;
}

export async function updateApplicationStatus(id, { status, hrNotes }) {
  const existing = await getApplicationById(id);
  if (!existing) return null;

  const nextStatus = status ?? existing.status;
  const nextNotes = hrNotes !== undefined ? hrNotes : existing.hrNotes;

  if (postgresUrl) {
    const pool = await getPgPool();
    await pool.query('UPDATE applications SET status = $1, hr_notes = $2 WHERE id = $3', [
      nextStatus,
      nextNotes,
      id,
    ]);
    return getApplicationById(id);
  }

  const db = await getSqliteDb();
  if (db) {
    db.prepare('UPDATE applications SET status = ?, hr_notes = ? WHERE id = ?').run(nextStatus, nextNotes, id);
    return getApplicationById(id);
  }

  const store = readJsonStore();
  const idx = store.rows.findIndex((r) => Number(r.id) === Number(id));
  if (idx === -1) return null;
  store.rows[idx].status = nextStatus;
  store.rows[idx].hr_notes = nextNotes;
  writeJsonStore(store);
  return mapRow(store.rows[idx]);
}

export async function deleteApplication(id) {
  const existing = await getApplicationById(id);
  if (!existing) return null;

  if (postgresUrl) {
    const pool = await getPgPool();
    await pool.query('DELETE FROM applications WHERE id = $1', [id]);
    return existing;
  }

  const db = await getSqliteDb();
  if (db) {
    db.prepare('DELETE FROM applications WHERE id = ?').run(id);
  } else {
    const store = readJsonStore();
    store.rows = store.rows.filter((r) => Number(r.id) !== Number(id));
    writeJsonStore(store);
  }

  const filePath = path.join(RESUMES_DIR, path.basename(existing.resumeStoredName));
  if (fs.existsSync(filePath)) {
    fs.unlink(filePath, () => {});
  }

  return existing;
}
