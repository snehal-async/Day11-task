import app from '../app.js';
import express from 'express';
import {registerController,loginController,getRefreshTokenController} from '../controller/auth.controller.js';

let router = express.Router();

router.post('/getRefreshToken', getRefreshTokenController);
router.post('/register',registerController);
router.post('/login',loginController);

export default router;