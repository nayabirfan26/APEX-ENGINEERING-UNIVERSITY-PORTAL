import { Router } from 'express';
import {
  submitApplication,
  getStudentApplication,
  getAllApplications,
  updateApplicationStatus
} from '../controllers/appController';
import { protect, adminOnly, AuthRequest } from '../middleware/authMiddleware';

const router = Router();

// Student endpoints
router.post('/apply', protect as any, submitApplication as any);
router.get('/status', protect as any, getStudentApplication as any);

// Admin endpoints
router.get('/admin/all', [protect, adminOnly] as any[], getAllApplications as any);
router.put('/admin/status/:id', [protect, adminOnly] as any[], updateApplicationStatus as any);

export default router;
