import express from 'express';
import userAuth from '../middleware/userAuth.js';
import { register, login, logout, verifyEmail, sendVerifyOtp } from '../controller/authController.js';
const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/logout', logout)
router.post('/send-verify-otp', sendVerifyOtp);
router.post('/verify-account', verifyEmail)


export default router;
