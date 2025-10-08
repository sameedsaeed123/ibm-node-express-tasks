
const axios = require('axios');

async function getAllBooks() {
  try {
    const res = await axios.get('http://localhost:3000/books');
    console.log('Books:', res.data);
  } catch (err) {
    console.error('Error fetching books', err.message);
  }
}

getAllBooks();
