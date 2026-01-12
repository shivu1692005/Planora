import express from 'express';
import { addEvent, cancelEvent, countEventsStatusByOrganizer, fetchRandomEventId, getEventData, getEventDataById, getEventDataByOrganizer, getEventDataByStatus, updateEvent } from '../Controllers/event.controller.mjs';
import upload from '../Middleware/multer.event.middleware.mjs';
import { authMiddleware } from '../Middleware/authentication.middleware.mjs';
const router = express.Router();

router.post('/add',authMiddleware,upload.array("previous_photos",6),addEvent);
router.post('/update/:id',upload.array("previous_photos",6),updateEvent);
router.get('/fetchAll',getEventData);
router.get('/fetchOne/:id',getEventDataById);
router.get('/fetchOneByOrganizer',authMiddleware,getEventDataByOrganizer);
router.get('/fetchByStatus/:status',getEventDataByStatus);
router.get('/countEventsStatusByOrganizer',authMiddleware,countEventsStatusByOrganizer);
router.get('/cancel/:event_id',cancelEvent);
router.get('/fetchRandomEventId',authMiddleware,fetchRandomEventId);

export default router;