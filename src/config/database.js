// import mongoose from 'mongoose';
// import dotenv from 'dotenv';
// dotenv.config();

// const connectDB = async()=>{
//     try {
//         await mongoose.connect(process.env.MONGO_URI);
//         console.log("Database connected successfully!")

//     } catch (error) {
//         console.error("Database connection failed",error);
//     }

// }

// export default connectDB;

import { Pool } from 'pg';
import dotenv from 'dotenv';
dotenv.config();

const pool = new Pool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT) || 5432,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
});

const connectDB = async () => {
    try {
        await pool.query('SELECT NOW()');
        console.log('PostgreSQL database connected successfully!');
    } catch (error) {
        console.error('Database connection failed', error);
    }
};

export { pool };
export default connectDB;


