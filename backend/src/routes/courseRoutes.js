import express from 'express';
import { createCourseInquiry } from '../controllers/courseController.js';

const router = express.Router();
router.post('/inquiry', createCourseInquiry);
export default router;
