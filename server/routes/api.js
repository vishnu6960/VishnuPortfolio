import { Router } from 'express';
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { profile } from '../data/profile.js';
import { sendContactEmails } from '../mailer.js';

const router = Router();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const MESSAGES_FILE = path.join(__dirname, '..', 'data', 'messages.json');
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

router.get('/health', (_req, res) => res.json({ status: 'ok' }));

router.get('/profile', (_req, res) => res.json(profile));

// Optional filter: /api/projects?category=personal
router.get('/projects', (req, res) => {
  const { category } = req.query;
  res.json(category ? profile.projects.filter((p) => p.category === category) : profile.projects);
});

router.get('/projects/:slug', (req, res) => {
  const project = profile.projects.find((p) => p.slug === req.params.slug);
  if (!project) return res.status(404).json({ error: 'Project not found' });
  res.json(project);
});

// Very small in-memory rate limit: 5 messages per IP per 10 minutes.
const hits = new Map();
const WINDOW_MS = 10 * 60 * 1000;
function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

router.post('/contact', async (req, res) => {
  const { name = '', email = '', subject = '', message = '' } = req.body || {};
  const errors = {};
  if (name.trim().length < 2) errors.name = 'Please enter your name.';
  if (!EMAIL_RE.test(email.trim())) errors.email = 'Please enter a valid email address.';
  if (message.trim().length < 10) errors.message = 'Message should be at least 10 characters.';
  if (name.length > 100 || subject.length > 150 || message.length > 3000) {
    errors.form = 'One of the fields is too long.';
  }
  if (Object.keys(errors).length) return res.status(400).json({ errors });

  if (rateLimited(req.ip)) {
    return res.status(429).json({ errors: { form: 'Too many messages. Please try again later.' } });
  }

  const entry = {
    name: name.trim(),
    email: email.trim(),
    subject: subject.trim(),
    message: message.trim(),
    receivedAt: new Date().toISOString()
  };

  // Keep a local backup copy of every message, even if email fails.
  try {
    let messages = [];
    try {
      messages = JSON.parse(await readFile(MESSAGES_FILE, 'utf8'));
    } catch {
      /* first message: file does not exist yet */
    }
    messages.push(entry);
    await writeFile(MESSAGES_FILE, JSON.stringify(messages, null, 2));
  } catch (err) {
    console.error('Failed to save message backup:', err.message);
  }

  try {
    await sendContactEmails(entry);
    res.status(201).json({ ok: true, message: 'Thanks! Your message has been sent. I’ll get back to you soon.' });
  } catch (err) {
    console.error('Failed to send contact email:', err.message);
    res.status(502).json({
      errors: { form: `Sorry, the message couldn’t be sent right now. Please email me at ${profile.email}.` }
    });
  }
});

export default router;
