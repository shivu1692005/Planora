import ContactMessages from "../Models/contactMessages.model.mjs";

export const addContactMessages = async (req,res) => {
    try {
        const {name,email,subject,message} = req.body;

        const newContactMessages = new ContactMessages({name,email,subject,message});
        const result = await newContactMessages.save();
        if(result){
            return res.status(201).json({
                success:true,
                message:'Your message has been successfully sent to the admin. Our team will reach out to you shortly via email',
            });
        }
        else{
            return res.status(400).json({
                success:false,
                message:'Failed to Send Message to Admin',
            });
        }
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:'Error While Sending Message to Admin',
            error:error.message,
        });
    }
}


export const fetchContactMessages = async (req,res) =>{
    try {
        const contactMessages = await ContactMessages.find().sort({ createdAt: -1 });

        res.status(200).json({
            success:true,
            contactMessages:contactMessages,
            message:`Contact Messages Fetch Successfully.`,
        });
    } catch (error) {
        res.status(500).json({
            success:false,
            message:`Error While Fetching Contact Messages`,
            error:error.message,
        });
    }
}