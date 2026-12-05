const express = require('express');
const fs = require('fs');
const path = require('path');
const send = require('./mailer');
const { welcome } = require('./emails');

const app = express();
const DB = path.join(__dirname, 'data', 'subscribers.json');
const SITE = process.env.SITE_URL || 'http://localhost:3000';
const read = () => { try { return JSON.parse(fs.readFileSync(DB, 'utf8')); } catch { return []; } };

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/subscribe', async (req, res) => {
  const name = String(req.body.name || '').trim().slice(0, 60);
  const email = String(req.body.email || '').trim().toLowerCase();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return res.status(400).json({ ok: false, error: 'Enter a valid email address.' });
  const list = read();
  if (!list.find(s => s.email === email)) {
    list.push({ name, email, joined: new Date().toISOString() });
    fs.writeFileSync(DB, JSON.stringify(list, null, 2));
    send(email, 'Welcome to Rootèva 💚 Your 10% gift inside', welcome(name, SITE + '/#products')).catch(e => console.error('Email error:', e.message));
  }
  res.json({ ok: true, code: 'WELCOME10' });
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Rootèva running at http://localhost:${port}`));
