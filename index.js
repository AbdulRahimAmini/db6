
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();
const app = express();
app.use(express.json());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Models
const Orphan = mongoose.model("Orphan", new mongoose.Schema({
 name:String, age:Number, gender:String
}));

// simple login
app.post("/api/login",(req,res)=>{
 if(req.body.username==="admin" && req.body.password==="1234"){
   res.json({ok:true});
 }else res.json({ok:false});
});

// API
app.get("/api/orphans", async (req,res)=>res.json(await Orphan.find()));
app.post("/api/orphans", async (req,res)=>{
 const d=new Orphan(req.body);
 await d.save();
 res.json(d);
});

// serve
app.use(express.static(path.join(__dirname,"client")));
app.get("*",(req,res)=>res.sendFile(path.join(__dirname,"client/index.html")));

mongoose.connect(process.env.MONGO_URI)
.then(()=>app.listen(process.env.PORT||10000))
.catch(e=>console.log(e));
