import express from 'express';
import cors from 'cors';
import targetRoutes from './routes/targetRoutes.js';

const app = express();

app.use(cors());
app.use(express.json());

// API endpoints
app.use('/api', targetRoutes);

export default app;