import Categories from '../Models/categories.model.mjs';

export const getCategoriesData = async (req,res) => {
    try {
        const categories = await Categories.find();
        if(categories){
            return res.status(200).json({
                success:true,
                message:'categories Found Successfully',
                categories:categories,
            });
        }else{
             return res.status(400).json({
                success:true,
                message:'categories Not Found',
            });
        }
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:'Error while Fetching categories Data',
            error:error.message,
        });
    }
}