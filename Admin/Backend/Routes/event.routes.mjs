import express from 'express';
import { cancelEvent, getEventAnalyticsData, getEventData} from '../Controllers/event.controller.mjs';
const router = express.Router();

router.get('/fetchAll',getEventData);
router.get('/fetchAnalytics',getEventAnalyticsData);
router.get('/cancel/:event_id',cancelEvent);

export default router;