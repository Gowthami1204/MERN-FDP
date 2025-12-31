const express = require("express");
const mdb= require("mongoose");
const cors=require('cors');
const Signup = require('./models/signupSchema');
const app = express();
app.use(express.json())
app.use(cors=("option"))
mdb.connect("mongodb://localhost:27017/vcetDB").then (()=>{
  console.log("Mongo DB connected Sucessfully");

}).catch((err)=>{
  console.log("Mongo connection unsucessful",err);
})

app.get("/",(req,res)=>{
  res.send("Welcome VCET to Backend Server")
})
app.get('/json',(req,res)  =>{
  res.json({"Message":"VCET COLLEGE","CLUSTER":"COMPUTING"})
})
app.get('/static',(req,res)  =>{
  res.sendFile("C:/Users/CSE BDA/Desktop/js code/Backend/index.html")
})
app.post("/signup",(req,res)=>{
  console.log(req.body);
  const {username,email,password} =req.body;
  console.log(username,email,password)
  const newUser = new Signup({
    username:username,
    email:email,
    password:password
  })
  newUser.save()
  res.json({"message":"Signup Sucessful",isSignup:true})
})
app.post('/login',async(req,res)=>{
  const { email,password} = req.body;
  console.log(email,password)
  const existingUser = await Signup.findOne({email:email})
  if(existingUser){
    if(existingUser.password == password)
    {
      res.json({"message":"Login Sucessful","isLogin":true})
    }
    else{
      res.json({"message":"Login Sucessful","isLogin":false})
    }
  }else {
      res.json({"message":"User not found","isLogin":false})
    }
})
app.listen(3001,()=>{
  console.log("Backend Server Started Successfully")
})
