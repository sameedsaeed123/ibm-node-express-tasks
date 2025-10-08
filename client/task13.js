// Task 13: Search by Title - Using Promises (axios)
const axios = require('axios');

function searchByTitle(title) {
  axios.get(`http://localhost:3000/books/title/${encodeURIComponent(title)}`)
    .then(res => console.log(res.data))
    .catch(err => console.error('Error:', err.response ? err.response.data : err.message));
}

const title = process.argv[2] || 'Martian';
searchByTitle(title);
