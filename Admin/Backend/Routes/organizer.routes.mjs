import express from 'express';
import { getOneOrganizerData } from '../Controllers/organizer.controller.mjs';

const router = express.Router();

router.get('/fetchOne/:user_id',getOneOrganizerData);

export default router;