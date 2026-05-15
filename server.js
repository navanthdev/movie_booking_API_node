const express=require('express');
const app=express()
const mongoose=require('mongoose');
require('dotenv').config();
app.use(express.json());
const initDBandServer=async()=>{
    app.listen(process.env.PORT,()=>{
        console.log("your server is running at http://localhost:3000")
    })
    try{
        await mongoose.connect(process.env.DB_URL)
        console.log("successfully connected to mongoDb")

    }catch(error){
        console.log("connection failed due to",error)

    }
}
initDBandServer();