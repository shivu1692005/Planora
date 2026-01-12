import express from 'express';
import { addPayment } from '../Controllers/payment.controller.mjs';
const router = express.Router();

router.post('/add/:booking_id',addPayment);

export default router;