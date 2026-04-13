import express from 'express';
import cors from "cors";
import dotenv from "dotenv";
import mongoose from 'mongoose';
import authRoutes from "./routes/auth.route.js"
import cookieParser from 'cookie-parser';
import userRoutes from './routes/user.route.js'
import taskRoutes from "./routes/task.route.js"
import exelExport from "./routes/report.route.js"
import path from 'path';
import { fileURLToPath } from 'url';




dotenv.config();

const __filename=fileURLToPath(import.meta.url)
const __dirname=path.dirname(__filename)




const app=express();

mongoose.connect(process.env.MONGO_URL)
.then(()=>{
    console.log("DataBase Connected")
}).catch((err)=>{
    console.log(err)
})


//MiddleWare to handle json Object in Req body.
app.use(express.json());



//Cors Enable
app.use(cors({
    origin:process.env.FRONT_END_URL,
    methods:["GET","POST","PUT","DELETE"],
    // allowedHeaders:["Content-Type","Authorization"],
    credentials:true,
}))


// ✅ Test route
app.get("/", (req, res) => {
  res.send("Backend is running ✅");
});


//cokie parser
app.use(cookieParser())



app.listen(3000,()=>{
    console.log("Server running on 3000")
})



app.use("/app/auth",authRoutes);
app.use("/app/users",userRoutes);
app.use("/app/tasks",taskRoutes);
app.use("/app/exel",exelExport)


//serve static files from "uploads" folder.
app.use("/uploads",express.static(path.join(__dirname,"uploads")))




app.use((err,req,res,next)=>{
    const statusCode=err.statusCode || 500;

    const message=err.message || "Internal Server Error"

    return res.status(statusCode).json({
        success:false,
        statusCode,
        message,
    })
})