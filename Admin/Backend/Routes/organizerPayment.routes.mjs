import express from 'express';
import { addorganizerPayment, fetchAllorganizerPayment } from '../Controllers/organizerPayment.controller.mjs';
const router = express.Router();

router.post('/add',addorganizerPayment);
router.get('/fetchAll',fetchAllorganizerPayment);

export default router;