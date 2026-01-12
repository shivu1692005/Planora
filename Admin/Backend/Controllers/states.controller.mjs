import States from '../Models/states.model.mjs';

export const getStatesData = async (req,res) => {
    try {
        const states = await States.find();
        if(states){
            return res.status(200).json({
                success:true,
                message:'states Found Successfully',
                states:states,
            });
        }else{
             return res.status(400).json({
                success:true,
                message:'states Not Found',
            });
        }
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:'Error while Fetching states Data',
            error:error.message,
        });
    }
}