

import jwt from 'jsonwebtoken';
import userModel from '../model/user.model.js';
import { generateAccessToken, generateRefreshToken } from '../utils/token.js';


const registerService = async (data) => {
    const {name,email,mobile,password} = data;  //put data instead req.body
                                                //coz we destrucutre data in async function
    
        if(!email||!password) throw new Error("All feilds are required");
        
    
        let isExisting = await userModel.findByEmail(email.trim());
    
        if(isExisting) throw new Error("User already exists");
        
     
        const newUser = await userModel.create({
            name,
            email,
            password,
            mobile
        });
    
        let accessToken = generateAccessToken(newUser.id);
        let refreshToken = generateRefreshToken(newUser.id);
    
        // Save refreshToken in PostgreSQL
        const updatedUser = await userModel.updateRefreshToken(newUser.id, refreshToken);

        return {
            accessToken,refreshToken,newUser: updatedUser
        }
}


const loginService = async (data) => {

            const {email,password} = data;
    
        if(!email||!password) throw new Error("All feilds are required");
        
    
        const isExisting = await userModel.findByEmail(email.trim());
    
        if(!isExisting) throw new Error("User not found");

        const isPasswordValid = userModel.comparePassword(password, isExisting.password);
        if(!isPasswordValid) throw new Error("Invalid credentials");
        

            let accessToken = generateAccessToken(isExisting.id);
            let refreshToken = generateRefreshToken(isExisting.id);

            const updatedUser = await userModel.updateRefreshToken(isExisting.id, refreshToken);

            return { 
                accessToken,refreshToken,isExisting: updatedUser
            }

}


const getRefreshTokenService = async(refreshToken)=>{


    //Used throw new error coz req & res are not here
     if(!refreshToken) throw new Error ("token not found");

            let decode = jwt.verify(refreshToken, process.env.JWT_SECRET_REFRESH);
            let user = await userModel.findById(decode.userId);

            if(!user) throw new Error("user not found")

            if(refreshToken !== user.refresh_token) throw new Error("unautherized user");
            

            let accessToken = generateAccessToken(user.id);

            //Pass this accessToken in controller 
            return{
                accessToken
            }
}


export {getRefreshTokenService,registerService,loginService};