import express from 'express';
import router from './route/route.js';
import homeRoutes from '../src/route/home.route.js'
import cookieParser from 'cookie-parser';
const app = express();

app.use(express.json());

app.use(cookieParser());

app.use('/api/auth',router);
app.use('/api/home',homeRoutes);

export default app;