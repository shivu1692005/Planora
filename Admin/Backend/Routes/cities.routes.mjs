import express from 'express';
import { getCitiesData } from '../Controllers/cities.controller.mjs';
const router = express.Router();

router.get('/fetchOne/:state_id',getCitiesData);

export default router;