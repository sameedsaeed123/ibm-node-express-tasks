const express = require('express');
const router = express.Router();
const { readData, writeData } = require('../utils');
const { authMiddleware } = require('../auth');

router.put('/books/:isbn/review', authMiddleware, (req, res) => {
  const username = req.user;
  const { isbn } = req.params;
  const { review } = req.body;
  if (!review) return res.status(400).json({ error: 'review required' });
  const data = readData();
  const book = data.books && data.books[isbn];
  if (!book) return res.status(404).json({ error: 'Book not found' });
  book.reviews = book.reviews || {};
  book.reviews[username] = review;
  data.users = data.users || {};
  data.users[username] = data.users[username] || { username, passwordHash: '', reviews: [] };
  if (!data.users[username].reviews.includes(isbn)) data.users[username].reviews.push(isbn);
  writeData(data);
  res.json({ message: 'Review added/updated' });
});

// Task 9: Delete book review added by that particular user
router.delete('/books/:isbn/review', authMiddleware, (req, res) => {
  const username = req.user;
  const { isbn } = req.params;
  const data = readData();
  const book = data.books && data.books[isbn];
  if (!book) return res.status(404).json({ error: 'Book not found' });
  if (book.reviews && book.reviews[username]) delete book.reviews[username];
  if (data.users && data.users[username]) {
    data.users[username].reviews = (data.users[username].reviews || []).filter(i => i !== isbn);
  }
  writeData(data);
  res.json({ message: 'Review deleted (if existed)' });
});

module.exports = router;
