const express = require('express');
const router = express.Router();
const { readData } = require('../utils');

// Task 2: Get the books based on ISBN
router.get('/books/isbn/:isbn', (req, res) => {
  const { isbn } = req.params;
  const data = readData();
  const book = data.books && data.books[isbn];
  if (!book) return res.status(404).json({ error: 'Book not found' });
  res.json(book);
});

module.exports = router;
