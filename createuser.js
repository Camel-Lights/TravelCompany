const bcrypt = require('bcrypt');
const pool = require('./db');

async function createUser() {
  const username = 'admin';
  const password = 'admin123';
  const hash = await bcrypt.hash(password, 10);

  await pool.query(
    'INSERT INTO users (username, password_hash, role) VALUES ($1, $2, $3)',
    [username, hash, 'admin']
  );

  console.log('Admin user created!');
  process.exit();
}

createUser();
