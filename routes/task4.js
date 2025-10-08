const express = require('express');
const router = express.Router();
const { getAllBooksArray } = require('../utils');

// Task 4: Get all books based on Title
router.get('/books/title/:title', (req, res) => {
  const title = req.params.title.toLowerCase();
  const books = getAllBooksArray().filter(b => b.title.toLowerCase().includes(title));
  res.json(books);
});

module.exports = router;
