import { Router } from 'express';

const router = Router();

router.get('/', (req, res) => {
  res.send('Server running with src folder setup!');
});

router.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

export default router;