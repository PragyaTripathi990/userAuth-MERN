import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import userModels from "../models/userModels.js";
import transporter from '../config/nodeMailer.js';
import { response } from 'express';

export const register = async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) return res.json({ success: false, message: "Missing details" });

  try {
    const existingUser = await userModels.findOne({ email });
    if (existingUser) return res.json({ success: false, message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new userModels({ name, email, password: hashedPassword });
    await user.save();

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    // send welcome email
    const mailOptions = {
      from: process.env.SENDER_EMAIL,
      to: email,  // dynamically send to the registered email
      subject: "Welcome to our App 🎉",
      text: `Hello ${name},\n\nThank you for registering on our app.`,
    };

    try {
        const info = await transporter.sendMail(mailOptions);
        console.log("📧 Welcome email sent:", info);
      } catch (mailErr) {
        console.error("❌ Failed to send mail:", mailErr);
      }

    return res.json({ success: true, message: "User registered successfully" });

  } catch (error) {
    console.error(error);
    return res.json({ success: false, message: error.message });
  }
};

export const login = async (req, res) => {
    const {email, password} = req.body
    if (!email || !password) {
        return res.json({success: false, message: "Missing details"})
    }
    try {
        const user = await userModels.findOne({email})
        if (!user) {
            return res.json({success: false, message: "User not found"})
        }
        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            return res.json({success: false, message: "Invalid credentials"})
        }
        const token = jwt.sign({id: user._id}, process.env.JWT_SECRET, {expiresIn: '7d'})
        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        });
        return res.json({success: true});

    } catch(error) {
        return res.json({success: false, message: error.message})
    }

}
export const logout = async (req, res) => {
    try{
        res.clearCookie('token', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        })
        return res.json({success: true, message: "Logged out successfully"})
    } catch (error) {
        return res.json({success: false, message: error.message})
    }
}

export const sendVerifyOtp = async (req, res) => {
    try {
        const {userId} = req.body
        const user = await userModels.findById(userId)
        if (user.isVerified) {
            return res.json({success: false, message: "Account already verified"})
        } 
       const otp = String(Math.floor(Math.random() * 900000 + 100000))
       user.verifyOtp = otp;
       user.verifyOtpExpireAt = Date.now() + 10 * 60 * 1000; // 10 minutes from now

       await user.save();
        const mailOptions = {
            from: process.env.SENDER_EMAIL,
            to: user.email,  // dynamically send to the registered email
            subject: "Account verification otp",
            text: `Your otp is: ${otp}. Valid for 10 minutes`,
        }
        await transporter.sendMail(mailOptions)
        res.json({success: true, message: "Otp sent to your email"})
    } catch(error) {
        res.json({success: false, message: error.message})
    }
}
export const verifyEmail = async (req, res) => {
    const {userId, otp} = req.body;
    if (!userId || !otp) {
        return res.json({success: false, message: "Missing details"})
    }
    try {
        const user = await userModels.findById(userId);
        if (!user) {
            return res.json({success: false, message: "User not found"})
        }
        if (user.verifyOtp !== otp || Date.now() > user.verifyOtpExpireAt) {
            return res.json({success: false, message: "Invalid or expired otp"})
        }
        user.isVerified = true;
        user.verifyOtp = '';
        user.verifyOtpExpireAt = 0;
        await user.save();
         return res.json({success: true, message: "Email verified successfully"})
    } catch (error) {
        res.json({success: false, message: error.message})
    }
}
