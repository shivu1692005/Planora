import express from 'express';
import { addContactMessages, fetchContactMessages } from '../Controllers/contactMessages.controller.mjs';
const router = express.Router();

router.post('/add',addContactMessages);
router.get('/fetchAll',fetchContactMessages);

export default router;