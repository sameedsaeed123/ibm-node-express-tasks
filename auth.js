const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const SECRET = process.env.JWT_SECRET || 'devsecret';

function generateToken(username) {
  return jwt.sign({ username }, SECRET, { expiresIn: '2h' });
}

function verifyToken(token) {
  try {
    return jwt.verify(token, SECRET);
  } catch (err) {
    return null;
  }
}

function authMiddleware(req, res, next) {
  const header = req.headers.authorization || req.headers['x-access-token'] || req.query.token;
  console.log('auth header:', header);
  if (!header) return res.status(401).json({ error: 'Missing token' });
  const auth = header.toString();
  const bearerPrefix = auth.slice(0,7);
  if (bearerPrefix.toLowerCase() !== 'bearer ') return res.status(401).json({ error: 'Missing token' });
  const token = auth.slice(7);
  const payload = verifyToken(token);
  if (!payload) return res.status(401).json({ error: 'Invalid token' });
  req.user = payload.username;
  next();
}

async function hashPassword(plain) {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(plain, salt);
}

async function comparePassword(plain, hash) {
  return bcrypt.compare(plain, hash);
}

module.exports = { generateToken, verifyToken, authMiddleware, hashPassword, comparePassword };
