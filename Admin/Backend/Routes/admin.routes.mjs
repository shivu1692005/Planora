import express from 'express';
import { getOneAdminData, isAdminLoggedIn, loginAdmin, logoutAdmin, registerAdmin, updateAdmin, updatePassword } from '../Controllers/admin.controller.mjs'; 
import { authMiddleware } from '../Middleware/authentication.middleware.mjs';
const router = express.Router();

router.post('/register',registerAdmin);
router.post('/login',loginAdmin);
router.post('/logout',logoutAdmin);
router.post('/updatePassword',updatePassword);
router.post('/update',authMiddleware,updateAdmin);
router.get('/isLogin',authMiddleware,isAdminLoggedIn);
router.get('/fetchOne',authMiddleware,getOneAdminData);

export default router;