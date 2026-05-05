require('dotenv').config();
const express = require('express');
const cors    = require('cors');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app  = express();
const PORT = process.env.PORT || 3000;

// ─── Middlewares globais ───────────────────────────────────────
app.use(cors());
app.use(express.json());

// ─── Health check ─────────────────────────────────────────────
app.get('/health', (req, res) =>
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
);

// ─── Rotas principais ─────────────────────────────────────────
app.use('/api/profile',                              require('./routes/profile'));
app.use('/api/profile/:profileId/experience',        require('./routes/experience'));
app.use('/api/profile/:profileId/education',         require('./routes/education'));
app.use('/api/profile/:profileId/skills',            require('./routes/skill'));
app.use('/api/profile/:profileId/projects',          require('./routes/project'));
app.use('/api/profile/:profileId/certificates',      require('./routes/certificate'));
app.use('/api/profile/:profileId/languages',         require('./routes/language'));
app.use('/api/profile/:profileId/contact',           require('./routes/contact'));

// ─── 404 e Error handler ──────────────────────────────────────
app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`🚀 Resume API running on http://localhost:${PORT}`);
  console.log(`   Health: http://localhost:${PORT}/health`);
});

module.exports = app;
