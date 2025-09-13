import express from 'express';
import dotenv from 'dotenv';
import connectDB from './db/db.js';
import todoRoute from './routes/todo.routes.js';
import userRoute from './routes/user.routes.js';
import cors from 'cors';
import cookieParser from 'cookie-parser';

dotenv.config();

const app = express();
const PORT = process.env.PORT||4002;

app.use(cors({
  origin: "http://localhost:5173", // frontend origin
  credentials: true,  
}));
app.use(express.json());
app.use(cookieParser());
app.use('/todo',todoRoute);
app.use('/user',userRoute);


connectDB();

app.listen(PORT,()=>{
    console.log(`Serve is running at PORT:${PORT}`);
})
