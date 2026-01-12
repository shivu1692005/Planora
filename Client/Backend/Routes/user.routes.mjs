import express from 'express';
import { registerUser ,loginUser, isUserLoggedIn , getOneUserData, updateUser, logoutUser, updatePassword} from '../Controllers/user.controller.mjs'; 
import { authMiddleware } from '../Middleware/authentication.middleware.mjs'; 
import upload from '../Middleware/multer.user.middleware.mjs';
const router = express.Router();

router.post('/register',registerUser);
router.post('/login',loginUser);
router.post('/updatePassword',updatePassword);
router.post('/logout',logoutUser);
router.put('/updateUser',authMiddleware,upload.single('profile_picture'),updateUser);
router.get('/isUserLoggedIn',authMiddleware,isUserLoggedIn);
router.get('/getOneUserData',authMiddleware,getOneUserData);

export default router;