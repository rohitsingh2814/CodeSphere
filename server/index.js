import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/connectDB.js";
dotenv.config();
import cors from "cors";
import cookieParser from "cookie-parser";
import authRouter from "./routes/auth.routes.js";
import userRouter from "./routes/user.routes.js";
const app= express();
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}));

app.use(express.json());
app.use(cookieParser());

app.get("/health",(req,res)=>{
    res.send("server running successfully");
});


app.use("/api/auth",authRouter);
app.use("/api/user",userRouter);




const PORT=process.env.PORT||6000;
app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`);
    connectDB();
})