const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const pool = require('../db');

router.post('/login', async (req, res) => {
  const { username, password } = req.body;

  try {
    const result = await pool.query('SELECT * FROM users WHERE username = $1', [username]);

    if (result.rows.length === 0) {
      return res.redirect('/login.html?error=Invalid username or password');
    }

    const user = result.rows[0];
    const match = await bcrypt.compare(password, user.password_hash);

    if (!match) {
      return res.redirect('/login.html?error=Invalid username or password');
    }

    req.session.user = { id: user.id, username: user.username, role: user.role };
    res.redirect('/dashboard');

  } catch (err) {
    console.log(err);
    res.redirect('/login.html?error=Something went wrong');
  }
});

const path = require('path');

router.get('/dashboard', (req, res) => {
  if (!req.session.user) return res.redirect('/login.html');
  res.sendFile(path.join(__dirname, '/../views/dashboard.html'));
});

router.get('/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/login.html');
});

router.get('/api/schedules', (req, res) => {
  if (!req.session.user) return res.status(401).json({ error: 'Unauthorized' });
  pool.query('SELECT * FROM schedules ORDER BY departure_time', (err, result) => {
    if (err) return res.status(500).json({ error: 'Database error' });
    res.json(result.rows);
  });
});

module.exports = router;
