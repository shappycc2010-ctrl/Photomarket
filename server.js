const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());

// Example API
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

// Example balance endpoint
app.get('/api/user/balance', (req, res) => {
  res.json({ balance: 0.00 });
});

// Serve frontend build
app.use(express.static(path.join(__dirname, '../frontend/build')));
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/build/index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
