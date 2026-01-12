import bcrypt from 'bcrypt';
import Admin from '../Models/admin.model.mjs';
import jwt from 'jsonwebtoken';

export const registerAdmin = async (req,res) => {
    try {
        const {name,username,password,role,email,phone,city,department,joinedDate,totalActions,activeHours} = req.body;
        const saltRounds = 10;
        const hashPassword = await bcrypt.hash(password,saltRounds);
        const newAdmin = new Admin({name,username,password:hashPassword,role,email,phone,city,department,joinedDate,totalActions,activeHours});
        const result = await newAdmin.save();
        if(result){
            return res.status(201).json({
                success:true,
                message:'Admin Registered Successfully',
            });
        }
        else{
            return res.status(400).json({
                success:false,
                message:'Failed to Register Admin',
            });
        }
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:'Error While Registering Admin',
            error:error.message,
        });
    }
}

export const loginAdmin = async (req,res) => {
    try {
        const {email,password} = req.body;
        const existingAdmin = await Admin.findOne({email});
        if(!existingAdmin){
            return res.status(400).json({
                success:false,
                message:'Admin not exists with this email.'
            });
        }
        else{
            const isPasswordMatch = await bcrypt.compare(password,existingAdmin.password);
            if(isPasswordMatch){
                const token = jwt.sign(
                    {admin_id:existingAdmin._id,email:existingAdmin.email},
                    process.env.JWT_SECRET,
                    {expiresIn:'1d'},
                );
                res.cookie("adminToken",token,{
                    httpOnly:true,
                    secure:false,
                });
                return res.status(200).json({
                    success:true,
                    message:'Login Successfully',
                });
            }
            else{
                return res.status(400).json({
                    success:false,
                    email:existingAdmin.email,
                    message:'Invalid Credentials',
                });
            }
        }
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:'Error while logging in Admin',
            error:error.message,
        });
    }
}

export const updateAdmin = async (req,res) =>{
    try {
        const {admin_id} = req.admin;
        const {name,username,email,phone,city,department,activeHours} = req.body;
        const existingAdmin = await Admin.findOne({username});
        const isAdminnameExist = (existingAdmin)? admin_id != existingAdmin._id:false;
        if(isAdminnameExist){
            return res.status(400).json({
                success:false,
                message:'Username already Exists.'
            });
        }
        const updateAdmin = await Admin.findByIdAndUpdate({_id:admin_id},{name,username,email,phone,city,department,activeHours},{new:true});
        res.status(201).json({
            success:true,
            message:'Admin Updated SuccessFully',
        });
    } catch (error) {
        res.status(500).json({
            success:false,
            message:'Error While Updating the Admin',
            error:error.message,
        });
    }
}

export const updatePassword = async (req,res) =>{
    try {
        const {email,confirmPassword} = req.body;
        const saltRounds = 10;
        const hashPassword = await bcrypt.hash(confirmPassword,saltRounds);
        const existingAdmin = await Admin.findOne({email});
        const updateAdmin = await Admin.findByIdAndUpdate({_id:existingAdmin._id},{password:hashPassword},{new:true});
        res.status(201).json({
            success:true,
            message:'Your password has been updated successfully. You can now log in using your new password.',
        });
    } catch (error) {
        res.status(500).json({
            success:false,
            message:'Error While Updating the Admin Password',
            error:error.message,
        });
    }
}

export const isAdminLoggedIn = async (req,res) => {
    try {
        const admin = req.admin;
        return res.status(200).json({
            success:true,
            message:'Admin is already logged In',
        });
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:'Error while Checking Admin log in or not',
            error:error.message,
        });
    }
}

export const getOneAdminData = async (req,res) => {
    try {
        const {admin_id} = req.admin;
        const admin = await Admin.findOne({_id:admin_id},{password:0});
        if(admin){
            return res.status(200).json({
                success:true,
                message:'Admin Found Successfully',
                admin:admin,
            });
        }else{
             return res.status(400).json({
                success:false,
                message:'Admin Not Found',
            });
        }
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:'Error while Fetching Admin Data',
            error:error.message,
        });
    }
}

export const logoutAdmin = async (req,res) => {
    try {
        res.clearCookie("adminToken",{
                httpOnly:true,
                secure:false,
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