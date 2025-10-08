const express = require('express');
const router = express.Router();
const { getAllBooksArray } = require('../utils');

router.get('/books', (req, res) => {
  const books = getAllBooksArray();
  res.json(books);
});

module.exports = router;
