// Task 11: Search by ISBN – Using Promises
const axios = require('axios');

function searchByISBN(isbn) {
  axios.get(`http://localhost:3000/books/isbn/${isbn}`)
    .then(res => console.log(res.data))
    .catch(err => console.error('Error:', err.response ? err.response.data : err.message));
}

const isbn = process.argv[2] || '9780143127741';
searchByISBN(isbn);
