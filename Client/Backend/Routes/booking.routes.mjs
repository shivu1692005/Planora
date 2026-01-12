import express from 'express';
import { addBooking, fetchOneByEventID, fetchOneByUserID } from '../Controllers/booking.controller.mjs';
import { authMiddleware } from '../Middleware/authentication.middleware.mjs';
const router = express.Router();

router.post('/add/:event_id',authMiddleware,addBooking);
router.get('/fetchOneByUserID',authMiddleware,fetchOneByUserID);
router.get('/fetchOneByEventID/:event_id',fetchOneByEventID);

export default router;