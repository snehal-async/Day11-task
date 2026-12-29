import jwt from 'jsonwebtoken';
import userModel from '../model/user.model.js';
const authMiddleware = async (req,res,next)=>{
    try {
        let token = req.cookies.accessToken;
        if(!token)
            return res.status(404).json({
                message:"Unautherized user",
            });
        let decode = jwt.verify(token, process.env.JWT_SECRET_ACCESS);
        if(!decode)
             return res.status(401).json({
                message:"Unautherized user",
            });
            let user=await userModel.findById(decode.userId);
            req.user = user;
            next();
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            message:"Error in Middleware",
        });
    }
}
export default authMiddleware;