import express from 'express';
import { authMiddleware } from '../Middleware/authentication.middleware.mjs'; 
import { getOneOrganizerData, isUserOrganizer, registerOrganizer, updateOrganizer } from '../Controllers/organizer.controller.mjs';

const router = express.Router();

router.post('/register',authMiddleware,registerOrganizer);
router.put('/updateOrganizer',authMiddleware,updateOrganizer);
router.get('/isUserOrganizer',authMiddleware,isUserOrganizer);
router.get('/getOneOrganizerData',authMiddleware,getOneOrganizerData);

export default router;