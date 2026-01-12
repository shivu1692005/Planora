import express from 'express';
import { authMiddleware } from '../Middleware/authentication.middleware.mjs';
import { sendOrganizerWelcomeEmail, sendOtp, sendWelcomeEmail, verifyOtp } from '../Controllers/mailer.controller.mjs';
const router = express.Router();

router.get('/sendOtp/:email',sendOtp);
router.post('/verifyOtp',verifyOtp);
router.get('/sendWelcomeEmail/:email',sendWelcomeEmail);
router.get('/sendOrganizerWelcomeEmail',authMiddleware,sendOrganizerWelcomeEmail);

export default router;