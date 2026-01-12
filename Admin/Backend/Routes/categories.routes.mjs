import express from 'express';
import { getCategoriesData } from '../Controllers/categories.controller.mjs';
const router = express.Router();

router.get('/fetchAll',getCategoriesData);

export default router;