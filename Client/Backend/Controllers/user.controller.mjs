import bcrypt from 'bcrypt';
import jwt from "jsonwebtoken";
import User from '../Models/user.model.mjs';
import fs from 'fs';
import path from 'path';
import Organizer from '../Models/organizer.model.mjs';

export const registerUser = async (req,res) => {
    try {
        const {email,password} = req.body;

        const existingUser = await User.findOne({email});
        if(existingUser){
            return res.status(400).json({
                success:false,
                message:'User already exists with this email.'
            });
        }
        else{
            const saltRounds = 10;
            const hashPassword = await bcrypt.hash(password,saltRounds);
            const newUser = new User({uname:"User_"+Date.now(),email,password:hashPassword});
            const result = await newUser.save();
            if(result){
                return res.status(201).json({
                    success:true,
                    message:'User Registered Successfully',
                });
            }
            else{
                return res.status(400).json({
                    success:false,
                    message:'Failed to Register User',
                });
            }
        }
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:'Error While Registering User',
            error:error.message,
        });
    }
}

export const loginUser = async (req,res) => {
    try {
        const {email,password,isRemember} = req.body;
        const existingUser = await User.findOne({email});
        if(!existingUser){
            return res.status(400).json({
                success:false,
                message:'User not exists with this email.'
            });
        }
        else{
            const isPasswordMatch = await bcrypt.compare(password,existingUser.password);
            if(isPasswordMatch){
                const token = jwt.sign(
                    {user_id:existingUser._id,email:existingUser.email},
                    process.env.JWT_SECRET,
                    {expiresIn:'3d'},
                );
                res.cookie("token",token,{
                    httpOnly:true,
                    secure:false,
                    ...(isRemember ? {maxAge: (60 * 60 * 24 * 7) * 1000}:{})
                });
                return res.status(200).json({
                    success:true,
                    message:'Login Successfully',
                });
            }
            else{
                return res.status(400).json({
                    success:false,
                    email:existingUser.email,
                    message:'Invalid Credentials',
                });
            }
        }
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:'Error while logging in user',
            error:error.message,
        });
    }
}

export const updateUser = async (req,res) =>{
    try {
        const {user_id} = req.user;
        const {uname,email,gender,city,oldImg} = req.body;
        const profile_picture = req.file ? req.file.path : oldImg;
        const existingUser = await User.findOne({uname});
        const isUsernameExist = (existingUser)?user_id != existingUser._id:false;
        if(isUsernameExist){
            (req.file)?await fs.unlink(path.join(process.cwd(), req.file.filename),(error)=> (error)? true:false):false;
            return res.status(400).json({
                success:false,
                message:'Username already Exists.'
            });
        }
        (req.file && oldImg && oldImg != 'images/user_profile_pic/UserProfile_Pic.png')?await fs.unlink(path.join(process.cwd(), oldImg),(error)=> (error)? true:false):false;
        const updateUser = await User.findByIdAndUpdate({_id:user_id},{uname,email,gender,city,profile_picture},{new:true});
        res.status(201).json({
            success:true,
            message:'User Updated SuccessFully',
        });
    } catch (error) {
        res.status(500).json({
            success:false,
            message:'Error While Updating the User',
            error:error.message,
        });
    }
}

export const updatePassword = async (req,res) =>{
    try {
        const {email,confirmPassword} = req.body;
        const saltRounds = 10;
        const hashPassword = await bcrypt.hash(confirmPassword,saltRounds);
        const existingUser = await User.findOne({email});
        const updateUser = await User.findByIdAndUpdate({_id:existingUser._id},{password:hashPassword},{new:true});
        res.status(201).json({
            success:true,
            message:'Your password has been updated successfully. You can now log in using your new password.',
        });
    } catch (error) {
        res.status(500).json({
            success:false,
            message:'Error While Updating the User Password',
            error:error.message,
        });
    }
}

export const isUserLoggedIn = async (req,res) => {
    try {
        const user = req.user;
        return res.status(200).json({
            success:true,
            message:'User is already logged In',
        });
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:'Error while Checking user log in or not',
            error:error.message,
        });
    }
}

export const getOneUserData = async (req,res) => {
    try {
        const {user_id} = req.user;
        const user = await User.findOne({_id:user_id},{password:0});
        if(user){
            return res.status(200).json({
                success:true,
                message:'User Found Successfully',
                user:user,
            });
        }else{
             return res.status(400).json({
                success:false,
                message:'User Not Found',
            });
        }
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:'Error while Fetching User Data',
            error:error.message,
        });
    }
}

export const logoutUser = async (req,res) => {
    try {
        res.clearCookie("token", {
            httpOnly: true,
            secure: false,  // match what you used in res.cookie
        });
        return res.status(200).json({
            success:true,
            message:'Logged out successfully',
        });
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:'Error while Logging Out',
            error:error.message,
        });
    }
}
