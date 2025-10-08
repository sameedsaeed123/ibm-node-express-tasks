// Task 12: Search by Author – Using Promises (axios)
const axios = require('axios');

function searchByAuthor(author) {
  axios.get(`http://localhost:3000/books/author/${encodeURIComponent(author)}`)
    .then(res => console.log(res.data))
    .catch(err => console.error('Error:', err.response ? err.response.data : err.message));
}

const author = process.argv[2] || 'Andy Weir';
searchByAuthor(author);
