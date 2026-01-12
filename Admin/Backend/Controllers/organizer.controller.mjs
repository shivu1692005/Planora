import Organizer from '../Models/organizer.model.mjs';

export const getOneOrganizerData = async (req,res) => {
    try {
        const user_id = req.params.user_id;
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

