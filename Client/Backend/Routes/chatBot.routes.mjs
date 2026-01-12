import express from 'express';
import { askToBot } from '../Controllers/chatBot.controller.mjs'
import { authMiddleware } from '../Middleware/authentication.middleware.mjs';
const router = express.Router();


router.post('/ask',authMiddleware,askToBot);

export default router;