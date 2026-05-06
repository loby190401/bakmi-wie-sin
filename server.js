const express = require('express');
const session = require('express-session');
const path    = require('path');

const app = express();

// ── MIDDLEWARE ────────────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({
  secret: 'wiesin-restaurant-secret-2025',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 24 * 60 * 60 * 1000, httpOnly: true } // 24 jam
}));
app.use(express.static(path.join(__dirname, 'public')));

// ── API ROUTES ────────────────────────────────────────────
app.use('/api/auth',   require('./routes/auth'));
app.use('/api/users',  require('./routes/users'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/laporan',require('./routes/laporan'));
app.use('/api/ck',     require('./routes/ck'));

// ── SPA FALLBACK ──────────────────────────────────────────
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ── START ─────────────────────────────────────────────────
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log('');
  console.log('╔════════════════════════════════════════╗');
  console.log('║     WIE SIN Restaurant System v1.0     ║');
  console.log('╠════════════════════════════════════════╣');
  console.log(`║  Server  : http://localhost:${PORT}        ║`);
  console.log('║  DB      : database/wiesin.db          ║');
  console.log('║  Login   : admin / admin123             ║');
  console.log('╚════════════════════════════════════════╝');
  console.log('');
});
