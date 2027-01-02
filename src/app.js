import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();  

app.use(cors({
origin: process.env.CORS_ORIGIN,
credentials: true
}))

app.use(express.json({limit: '16kb'})); // it allow and set a limit of json type data
app.use(express.urlencoded({extended: true, limit: '16kb'})); // it allow and set a limit of urlencoded type data
app.use(express.static('public')); // it allow and set a limit of static type data
app.use(cookieParser()); // it allow and set a limit of cookie type data
export default app;