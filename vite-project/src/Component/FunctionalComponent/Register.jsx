import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
const Register = () => {
  const {username,setUsername}=useState("");
  const {email,setEmail}=useState("");
  const {password,setPassword}=useState("");
  navigator = useNavigate()
  const handleSignup = = async(e)=>{e.preventDefault();
    const req = await axios.post("http://localhost:3001/signup",{

    username:username,
    email:email,
    password:password
    })
    console.log(req)
    console.log(req.data);
    console.log(req.data.isSignup,req.data.message);
    const isSignup = req.data isSignup;
    if(isSignup){
      alert

    }
      alert(ReadableByteStreamController.data.message)
  }
  return (
    <section>
      <form onSubmit={handleSignup}>
        <label htmlFor="username">username</label>
        <input type="text" id="username" name="username" 
        onChange={(e)=>setUsername(e.target.value)}/><br /><br />
        <input type="text" id="email" name="email" 
        onChange={(e)=>setEmail(e.target.)}/><br /><br />
        <input type="text" id="password" name="password" 
        onChange={(e)=>setPassword(e.target.value)}/><br /><br />
        <label htmlFor="email">Email ID:</label>
        <input type="email" id="email" name="email" /><br /><br />
        <label htmlFor="password">Password:</label>
        <input type="password" id="password" name="password" /><br /><br />
        <button>Submit</button>
      </form>
      <p>Already have an account: <Link to ="/login"></Link></p>
    </section>
  );
};
export default Register;