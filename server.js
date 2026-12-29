import app from './src/app.js';
import mongoose from 'mongoose';
import connectDB from './src/config/database.js';
import dns from 'node:dns';
import dotenv from 'dotenv';

dotenv.config();
dns.setServers(['8.8.8.8', '1.1.1.1']);

const Port = process.env.PORT || 4000;

// Async function banakar DB connect hone ka wait karo
const startServer = async () => {
    try {
        await connectDB(); // Yaha rukega jab tak DB connect na ho jaye
        
        // DB connect hone ke baad hi server start hoga
        app.listen(Port, () => {
            console.log(`Server is running on ${Port}`);
        });
    } catch (error) {
        console.error("Database connection failed:", error);
        process.exit(1); // Agar DB connect na ho toh app band kar do
    }
};

startServer();