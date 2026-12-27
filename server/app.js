import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import multer from 'multer';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import {
  ALLOWED_COMPANIES,
  ALLOWED_STATUSES,
  STORAGE_MODE,
  deleteApplication,
  getApplicationResume,
  getApplicationStats,
  insertApplication,
  listApplications,
  updateApplicationStatus,
} from './db.js';
import { sendApplicationNotification } from './mailer.js';

const JWT_SECRET = process.env.JWT_SECRET || 'jd-group-dev-secret-change-in-env';
const DIST_DIR = path.resolve(process.cwd(), 'dist');

export const app = express();
app.use(express.json());

// Use memory storage so uploads work seamlessly on both local Node.js and read-only Vercel Serverless
const ALLOWED_EXTS = new Set(['.pdf', '.doc', '.docx']);
const ALLOWED_MIMES = new Set([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/octet-stream',
]);

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (!ALLOWED_EXTS.has(ext) || !ALLOWED_MIMES.has(file.mimetype)) {
      return cb(new Error('Invalid file type. Only .pdf, .doc, and .docx resumes are allowed.'));
    }
    cb(null, true);
  },
});

const buildSafeFileName = (originalName) => {
  const ext = path.extname(originalName).toLowerCase();
  const safeBase = path
    .basename(originalName, ext)
    .replace(/[^a-zA-Z0-9_-]/g, '_')
    .slice(0, 48);
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${safeBase}${ext}`;
};

// Admin JWT middleware
function requireAdmin(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : '';

  if (!token) {
    return res.status(401).json({ error: 'Unauthorized. Admin authentication required.' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.admin = decoded;
    return next();
  } catch {
    return res.status(401).json({ error: 'Invalid or expired admin session. Please log in again.' });
  }
}

// Health check (safe boolean diagnostics only — never exposes secret values)
app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'jd-group-careers-api',
    storage: STORAGE_MODE,
    emailConfigured: Boolean(
      process.env.GMAIL_USER &&
        process.env.GMAIL_APP_PASSWORD &&
        !process.env.GMAIL_USER.includes('your-sender-gmail')
    ),
    adminEnvConfigured: {
      adminEmailSet: Boolean(process.env.ADMIN_EMAIL && process.env.ADMIN_EMAIL.trim()),
      adminPasswordSet: Boolean(process.env.ADMIN_PASSWORD && process.env.ADMIN_PASSWORD.trim()),
      adminHashSet: Boolean(
        process.env.ADMIN_PASSWORD_HASH && process.env.ADMIN_PASSWORD_HASH.trim().startsWith('$2')
      ),
    },
  });
});

// 1. POST /api/applications (Public)
app.post('/api/applications', (req, res) => {
  upload.single('resume')(req, res, async (uploadErr) => {
    if (uploadErr) {
      if (uploadErr.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json({ error: 'Resume file exceeds the maximum 5 MB limit.' });
      }
      return res.status(400).json({ error: uploadErr.message || 'Resume upload failed.' });
    }

    const file = req.file;
    const {
      fullName = '',
      email = '',
      phone = '',
      company = '',
      role = '',
      experience = '',
      city = '',
      coverNote = '',
    } = req.body || {};

    const cleanName = String(fullName).trim();
    const cleanEmail = String(email).trim();
    const cleanPhone = String(phone).trim();
    const cleanCompany = String(company).trim();
    const cleanRole = String(role).trim();

    if (!cleanName || cleanName.length < 2) {
      return res.status(400).json({ error: 'Full Name is required.' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
      return res.status(400).json({ error: 'Please provide a valid Email Address.' });
    }

    const phoneDigits = cleanPhone.replace(/\D/g, '');
    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      return res.status(400).json({ error: 'Please provide a valid Phone / WhatsApp number.' });
    }

    if (!ALLOWED_COMPANIES.includes(cleanCompany)) {
      return res.status(400).json({ error: 'Please select a valid JD Group company.' });
    }

    if (!cleanRole) {
      return res.status(400).json({ error: 'Please select the role you are applying for.' });
    }

    if (!file) {
      return res.status(400).json({ error: 'Please attach your Resume / CV (.pdf, .doc, or .docx, max 5 MB).' });
    }

    try {
      const storedName = buildSafeFileName(file.originalname);
      const saved = await insertApplication({
        fullName: cleanName,
        email: cleanEmail,
        phone: cleanPhone,
        company: cleanCompany,
        role: cleanRole,
        experience: String(experience).trim(),
        city: String(city).trim(),
        coverNote: String(coverNote).trim(),
        resumeOriginalName: file.originalname,
        resumeStoredName: storedName,
        resumeMime: file.mimetype,
        resumeSize: file.size,
        resumeBuffer: file.buffer,
      });

      const emailResult = await sendApplicationNotification(saved, file.buffer);

      return res.status(201).json({
        success: true,
        application: {
          id: saved.id,
          fullName: saved.fullName,
          company: saved.company,
          role: saved.role,
          status: saved.status,
          createdAt: saved.createdAt,
        },
        emailNotified: emailResult.sent,
      });
    } catch (err) {
      console.error('[API] Error saving application:', err);
      return res.status(500).json({
        error: 'Unable to save application right now. Please retry or email marketing@jdgroupindia.com.',
      });
    }
  });
});

// 2. POST /api/admin/login (Admin Auth)
app.post('/api/admin/login', (req, res) => {
  const { email = '', password = '' } = req.body || {};
  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@jdgroupindia.com').trim().toLowerCase();
  const passwordHash = (process.env.ADMIN_PASSWORD_HASH || '').trim();
  const plainPassword = (process.env.ADMIN_PASSWORD || 'JDGroupAdmin@2026').trim();

  if (String(email).trim().toLowerCase() !== adminEmail) {
    return res.status(401).json({ error: 'Invalid admin email or password.' });
  }

  let passwordValid = false;
  if (passwordHash && passwordHash.startsWith('$2')) {
    passwordValid = bcrypt.compareSync(String(password), passwordHash);
  } else {
    passwordValid = String(password).trim() === plainPassword;
  }

  if (!passwordValid) {
    return res.status(401).json({ error: 'Invalid admin email or password.' });
  }

  const token = jwt.sign({ role: 'owner', email: adminEmail }, JWT_SECRET, { expiresIn: '12h' });
  return res.json({
    token,
    admin: { email: adminEmail },
  });
});

// 3. GET /api/admin/applications (Protected)
app.get('/api/admin/applications', requireAdmin, async (req, res) => {
  try {
    const { company, status, q } = req.query;
    const applications = await listApplications({
      company: typeof company === 'string' ? company : undefined,
      status: typeof status === 'string' ? status : undefined,
      q: typeof q === 'string' ? q : undefined,
    });
    const stats = await getApplicationStats();
    return res.json({ applications, stats });
  } catch (err) {
    console.error('[API] Error listing applications:', err);
    return res.status(500).json({ error: 'Unable to fetch applications.' });
  }
});

// 4. PATCH /api/admin/applications/:id (Protected)
app.patch('/api/admin/applications/:id', requireAdmin, async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid application ID.' });
  }

  const { status, hrNotes } = req.body || {};
  if (status !== undefined && !ALLOWED_STATUSES.includes(status)) {
    return res.status(400).json({ error: 'Invalid application status value.' });
  }

  try {
    const updated = await updateApplicationStatus(id, {
      status,
      hrNotes: hrNotes !== undefined ? String(hrNotes) : undefined,
    });

    if (!updated) {
      return res.status(404).json({ error: 'Application not found.' });
    }

    return res.json({ application: updated, stats: await getApplicationStats() });
  } catch (err) {
    console.error('[API] Error updating application:', err);
    return res.status(500).json({ error: 'Unable to update application.' });
  }
});

// 5. GET /api/admin/applications/:id/resume (Protected)
app.get('/api/admin/applications/:id/resume', requireAdmin, async (req, res) => {
  const id = Number(req.params.id);
  try {
    const resume = await getApplicationResume(id);
    if (!resume) {
      return res.status(404).json({ error: 'Resume file not found on server.' });
    }

    const isDownload = req.query.download === '1';
    res.setHeader('Content-Type', resume.mime || 'application/octet-stream');
    res.setHeader(
      'Content-Disposition',
      `${isDownload ? 'attachment' : 'inline'}; filename="${encodeURIComponent(resume.originalName)}"`
    );
    return res.send(resume.buffer);
  } catch (err) {
    console.error('[API] Error reading resume:', err);
    return res.status(500).json({ error: 'Unable to read resume file.' });
  }
});

// 6. DELETE /api/admin/applications/:id (Protected)
app.delete('/api/admin/applications/:id', requireAdmin, async (req, res) => {
  const id = Number(req.params.id);
  try {
    const deleted = await deleteApplication(id);
    if (!deleted) {
      return res.status(404).json({ error: 'Application not found.' });
    }

    return res.json({ success: true, stats: await getApplicationStats() });
  } catch (err) {
    console.error('[API] Error deleting application:', err);
    return res.status(500).json({ error: 'Unable to delete application.' });
  }
});

// Serve production Vite build & SPA routes when running locally with dist/
if (!process.env.VERCEL && fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR, { dotfiles: 'allow' }));
  app.use((req, res, next) => {
    if (req.method !== 'GET' || req.path.startsWith('/api/')) return next();
    return res.sendFile(path.join(DIST_DIR, 'index.html'), { dotfiles: 'allow' });
  });
}

export default app;
