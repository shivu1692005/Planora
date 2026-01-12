import express from 'express';
import { fetchSiteSettings} from '../Controllers/siteSettings.controller.mjs';
const router = express.Router();

router.get('/fetchAll',fetchSiteSettings);

export default router;