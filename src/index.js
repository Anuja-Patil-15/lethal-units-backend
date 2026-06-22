import 'dotenv/config';
import express from 'express';
import cors from 'cors';

import texturesRouter from './routes/textures.js';
import collectionsRouter from './routes/collections.js';
import productsRouter from './routes/products.js';
import quizRouter from './routes/quiz.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/api/textures', texturesRouter);
app.use('/api/collections', collectionsRouter);
app.use('/api/products', productsRouter);
app.use('/api/quiz', quizRouter);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Lethal Units API running on http://localhost:${PORT}`);
});
