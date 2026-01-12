import express from 'express';
import { getStatesData } from '../Controllers/states.controller.mjs';
const router = express.Router();

router.get('/fetchAll',getStatesData);

export default router;