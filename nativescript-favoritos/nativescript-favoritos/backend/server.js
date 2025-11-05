const express = require('express');
const cors = require('cors');
const data = require('./data.json');

const app = express();
app.use(cors());
app.use(express.json());

// GET /items?query=texto&category=abc
app.get('/items', (req, res) => {
  const { query = '', category } = req.query;
  let result = data.items || [];

  if (query) {
    const q = query.toLowerCase();
    result = result.filter(item =>
      (item.title && item.title.toLowerCase().includes(q)) ||
      (item.description && item.description.toLowerCase().includes(q))
    );
  }

  if (category) {
    result = result.filter(item => item.category === category);
  }

  res.json({ count: result.length, items: result });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API escuchando en http://localhost:${PORT}`));
