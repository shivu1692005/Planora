import jwt from "jsonwebtoken";

export const authMiddleware = async (req,res,next) => {
    try {
        const token = req.cookies.adminToken;
        if(!token){
            res.status(200).json({
                success:false,
                message:'New Admin or Admin data not Found',
            });
        }
        else{
            const decoded = jwt.verify(token,process.env.JWT_SECRET);
            if(decoded){
                req.admin = decoded;
                next();
            }
            else{
                res.status(400).json({
                    success:false,
                    message:'Invalid Authentication',
                });
            }
        }
    } catch (error) {
        res.status(500).json({
            success:false,
            message:'Login Session Expired. You need to log in again.',
            error:error.message,
        });
    }
}
