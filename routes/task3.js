const express = require('express');
const router = express.Router();
const { getAllBooksArray } = require('../utils');

router.get('/books/author/:author', (req, res) => {
  const author = req.params.author.toLowerCase();
  const books = getAllBooksArray().filter(b => b.author.toLowerCase().includes(author));
  res.json(books);
});

module.exports = router;
