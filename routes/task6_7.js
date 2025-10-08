const express = require('express');
const router = express.Router();
const { readData, writeData } = require('../utils');
const { generateToken, hashPassword, comparePassword } = require('../auth');

router.post('/register', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ error: 'username and password required' });
  const data = readData();
  data.users = data.users || {};
  if (data.users[username]) return res.status(400).json({ error: 'User exists' });
  const passwordHash = await hashPassword(password);
  data.users[username] = { username, passwordHash, reviews: [] };
  
  writeData(data);
  res.json({ message: 'User registered', user: username});
});

router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  const data = readData();
  const user = data.users && data.users[username];
  if (!user) return res.status(400).json({ error: 'Invalid credentials' });
  const ok = await comparePassword(password, user.passwordHash);
  if (!ok) return res.status(400).json({ error: 'Invalid credentials' });
  const token = generateToken(username);
  res.json({ token ,user:username});
});

module.exports = router;
