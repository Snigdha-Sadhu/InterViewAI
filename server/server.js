import dotenv from "dotenv";
dotenv.config();

import dns from "dns";
dns.setDefaultResultOrder("ipv4first");
dns.setServers(['8.8.8.8', '8.8.4.4', '1.1.1.1']);

import express from "express";
import cors from "cors"
import mongoose from "mongoose";
import AuthRoutes from "./routes/AuthRoutes.js";
import  InterviewRoutes from "./routes/InterviewRoutes.js";
import MockRoutes from"./routes/MockRoutes.js"
const app=express();
app.use(express.json());
app.use(cors({origin:process.env.CLIENT_URL,credentials:true,
   allowedHeaders: ['Content-Type', 'Authorization'], 
}));
 app.use("/api/auth",AuthRoutes);
app.use("/api/interview",InterviewRoutes);
app.use("/api/mock",MockRoutes);

// const PORT=5000;
 mongoose.connect(process.env.MONGO_URL) .then(()=>{
  console.log('mongodb connected');
  app.listen(process.env.PORT,()=>console.log(`server running ${process.env.PORT}`))
})
