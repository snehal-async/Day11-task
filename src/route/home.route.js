import express from 'express';
import authMiddleware from '../middleware/auth.moddleware.js';

const router = express.Router();

router.get("/",
    authMiddleware,(req,res) => {
        try {
            console.log(req);
            return res.send("Ok mai home ke andar hu");
        } catch (error) {
            return res.status(500).json({
                message:"Internal server error",
            });
        }
    }
);

export default router;