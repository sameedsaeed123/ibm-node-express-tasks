const express = require('express');
const router = express.Router();
const { readData } = require('../utils');

// Task 5: Get book Review
router.get('/books/:isbn/reviews', (req, res) => {
  const { isbn } = req.params;
  const data = readData();
  const book = data.books && data.books[isbn];
  if (!book) return res.status(404).json({ error: 'Book not found' });
  res.json(book.reviews || {});
});

module.exports = router;
