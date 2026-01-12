import express from 'express';
import { getAllCitiesData, getCitiesData } from '../Controllers/cities.controller.mjs';
const router = express.Router();

router.get('/fetchAll',getAllCitiesData);
router.get('/fetchOne/:state_id',getCitiesData);

export default router;