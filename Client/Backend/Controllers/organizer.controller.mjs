import Organizer from '../Models/organizer.model.mjs';
import User from '../Models/user.model.mjs';

export const registerOrganizer = async (req,res) => {
    try {
        const {user_id} = req.user;
        const {companyName,businessEmail,gstNumber,address} = req.body;

        const newOrganizer = new Organizer({user_id,company_name:companyName,bussiness_email:businessEmail,gst_number:gstNumber,address:address});
        const result = await newOrganizer.save();
        if(result){
            const updateUser = await User.findByIdAndUpdate({_id:user_id},{isOrganizer:true},{new:true});
            return res.status(201).json({
                success:true,
                message:'Welcome to EvenueFy! Excited to start this journey with you.',
            });
        }
        else{
            return res.status(400).json({
                success:false,
                message:'Failed to create organizer account.',
            });
        }
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:'Error while creating organizer account.',
            error:error.message,
        });
    }
}
export const updateOrganizer = async (req,res) =>{
    try {
        const {user_id} = req.user;
        const {company_name,bussiness_email,gst_number,address} = req.body;
        const existingOrganizer = await Organizer.findOne({user_id});
         if(!existingOrganizer){
            return res.status(400).json({
                success:false,
                message:'Organizer not exists.'
            });
        }
        const updateOrganizer = await Organizer.findByIdAndUpdate({_id:existingOrganizer._id},{company_name,bussiness_email,gst_number,address},{new:true});
        res.status(201).json({
            success:true,
            message:'Organizer Updated SuccessFully',
        });
    } catch (error) {
        res.status(500).json({
            success:false,
            message:'Error While Updating the Organizer',
            error:error.message,
        });
    }
}

export const isUserOrganizer = async (req,res) => {
    try {
        const {user_id} = req.user;
        const user = await Organizer.findOne({user_id});
        if(user){
            return res.status(200).json({
                success:true,
                message:'User is already Register as Organizer',
            });
        }
        else{
            return res.status(200).json({
                success:false,
                message:'User is Not Register as Organizer',
            });
        }
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:'Error while Checking User is Organizer or not',
            error:error.message,
        });
    }
} 

export const getOneOrganizerData = async (req,res) => {
    try {
        const {user_id} = req.user;
        const organizer = await Organizer.findOne({user_id},{user_id:0});
        if(organizer){
            return res.status(200).json({
                success:true,
                message:'Organizer Found Successfully',
                organizer:organizer,
            });
        }else{
             return res.status(400).json({
                success:true,
                message:'Organizer Not Found',
            });
        }
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:'Error while Fetching User Organizer',
            error:error.message,
        });
    }
}

