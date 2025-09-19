import express from "express";

const app= express();
app.get("/",(req,res)=>{
    res.json("Service is up and running.....")
})


app.listen(5057,()=>{
    console.log("Service is running on port 5057")
})