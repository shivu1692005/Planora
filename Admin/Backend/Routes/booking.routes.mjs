import express from 'express';
import {  fetchAll, getBookingAnalyticsData } from '../Controllers/booking.controller.mjs';
const router = express.Router();

router.get('/fetchAll',fetchAll);
router.get('/fetchAnalytics',getBookingAnalyticsData);

export default router;