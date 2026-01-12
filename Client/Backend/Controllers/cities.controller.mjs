import Cities from '../Models/cities.model.mjs';

export const getAllCitiesData = async (req,res) => {
    try {
        const cities = await Cities.find();
        if(cities){
            return res.status(200).json({
                success:true,
                message:'cities Found Successfully',
                cities:cities,
            });
        }else{
             return res.status(400).json({
                success:true,
                message:'cities Not Found',
            });
        }
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:'Error while Fetching cities Data',
            error:error.message,
        });
    }
}
export const getCitiesData = async (req,res) => {
    try {
        const state_id = req.params.state_id;
        const cities = await Cities.find({state_id});
        if(cities){
            return res.status(200).json({
                success:true,
                message:'cities Found Successfully',
                cities:cities,
            });
        }else{
             return res.status(400).json({
                success:true,
                message:'cities Not Found',
            });
        }
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:'Error while Fetching cities Data',
            error:error.message,
        });
    }
}