import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import { connectToMongo } from "./db/db.ts";
import userRouter from "./routes/user.route.ts";

dotenv.config();

connectToMongo();

const app = express();

//Required configurations  
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());

//route
app.use("/",userRouter);

app.get("/",(req,res) => {
    res.send("Hello, world");
});

export default app;
