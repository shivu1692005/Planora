import express from 'express';
import { getAllUserData, getUserAnalyticsData, toggleUserBlock} from '../Controllers/user.controller.mjs'; 
const router = express.Router();

router.get('/fetchAll',getAllUserData);
router.get('/fetchAnalytics',getUserAnalyticsData);
router.put('/toggleBlock',toggleUserBlock);

export default router;