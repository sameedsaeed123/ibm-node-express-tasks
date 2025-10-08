const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(bodyParser.json());

// Dynamically load all route files from the routes directory
const routesDir = path.join(__dirname, 'routes');
try {
  const files = fs.readdirSync(routesDir);
  files.filter(f => f.endsWith('.js')).forEach(file => {
    const routePath = `./routes/${file}`;
    try {
      const router = require(routePath);
      app.use('/', router);
      console.log(`Loaded route: ${routePath}`);
    } catch (err) {
      console.warn(`Failed to load ${routePath}:`, err.message);
    }
  });
} catch (err) {
  console.warn('Could not read routes directory:', err.message);
}

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
