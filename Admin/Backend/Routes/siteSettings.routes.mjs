import express from 'express';
import { exportDatabase, fetchSiteSettings, importDatabase, toggleMaintenanceMode } from '../Controllers/siteSettings.controller.mjs';
import upload from '../Middleware/multer.import.middleware.mjs';
const router = express.Router();

router.get('/fetchAll',fetchSiteSettings);
router.get('/export',exportDatabase);
router.post('/import',upload.single('backupFile'),importDatabase);
router.get('/MaintenanceMode/toggle',toggleMaintenanceMode);

export default router;