const express = require('express');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname)));

app.get('/env.js', (req, res) => {
  const key = process.env.OPENWEATHER_KEY || '';
  res.set('Content-Type', 'application/javascript');
  res.send(`window.__ENV = { OPENWEATHER_KEY: "${key}" };`);
});

app.listen(PORT, () => {
  console.log(`Dev server running on http://localhost:${PORT}`);
});
