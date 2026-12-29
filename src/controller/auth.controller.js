import userModel from '../model/user.model.js';
import router from '../route/route.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import cookieParser from 'cookieparser'
import { generateAccessToken, generateRefreshToken } from '../utils/token.js';
import { getRefreshTokenService, loginService, registerService } from '../service/auth.service.js';

const registerController = async(req,res)=>{
    try {

        //Pass req.body and access as data in service
        let {accessToken,refreshToken,newUser} = await registerService(req.body); 


        //Cookies me bhej diya dono tokens ko
        res.cookie("accessToken",accessToken,{
            httpOnly : true,
            maxAge: 15*60*1000,  //15 minutes
        });
    
        res.cookie("refreshToken",refreshToken,{
            httpOnly : true,
            maxAge:24*60*60*1000,    //1 day
        });

     return res.status(201).json({
            message:"User Created Successfulyy",
            user:newUser,
        });
    }
    
    catch (error) {
        console.log(error)
        return res.status(500).json({
            message:"Internal Server error",
        });
    }   
}

const loginController = async (req,res) => {
    try {
        
        let {accessToken,refreshToken,isExisting} = await loginService(req.body);

            // let comparePAss = isExisting.comparePassword(password);

            // let token = isExisting.generateJWT();
            // res.cookie("token",token);


                res.cookie("accessToken", accessToken, {
                httpOnly: true,

                maxAge: 15 * 60 * 1000,
                });

                res.cookie("refreshToken", refreshToken, {
                httpOnly: true,

                maxAge: 24 * 60 * 60 * 1000,
                });



            return res.status(201).json({
            message:"User logged in successfully",
            user:isExisting,
        });
    
    } catch (error) {
        console.log(error)
        return res.status(500).json({
            message:"Internal Server Error",
        });
    }
}

const getRefreshTokenController = async (req,res) => {
    try {
        
        let refreshToken = req.cookies.refreshToken;

        let {accessToken} = await getRefreshTokenService(refreshToken);
         
            res.cookie("accessToken",accessToken,{
                heepOnly: true,
            });

        return res.status(200).json({
            message:"accessToken generated",
        });


    } catch (error) {
        console.log(error)
        return res.status(500).json({
            message:"Internal server error",
        });
    }
}

export {registerController,loginController,getRefreshTokenController}