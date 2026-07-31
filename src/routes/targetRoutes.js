import { Router } from 'express';
import {
  getTargets,
  createTarget,
  updateTarget,
  deleteTarget,
  getSections,
  createSection,
} from '../controllers/targetController.js';

const router = Router();

// Target endpoints
router.get('/targets', getTargets);
router.post('/targets', createTarget);
router.patch('/targets/:id', updateTarget);
router.delete('/targets/:id', deleteTarget);

// Section endpoints
router.get('/sections', getSections);
router.post('/sections', createSection);

export default router;