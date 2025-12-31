//import { useState } from 'react'
//import reactLogo from './assets/react.svg'
//import viteLogo from '/vite.svg'
//import './App.css'
import ClassCom from "./Component/ClassComponent/Component"
import FuncCom from "./Component/FunctionalComponent/FunctionalComponenteg"
import Fc from "./Component/FunctionalComponent/Fc"
import Props from "./Component/FunctionalComponent/Props"
import State from "./Component/Hooks/state"
import Navebar from "./Component/FunctionalComponent/Navebar"
import { BrowserRouter,Route,Routes } from "react-router-dom";
import Home from "./Component/FunctionalComponent/Home"
import Login from "./Component/FunctionalComponent/login"
import StateEg from "./Component/Hooks/state"
import Register from "./Component/FunctionalComponent/Register"
import Effect from "./Component/Hooks/Effects"
import Ref from "./Component/Hooks/Ref"
import Contact from "./Component/FunctionalComponent/contact"
import EffectWithAPI from "./Component/Hooks/EffectWithAPI"
import { useEffect } from "react"
import "./Component/FunctionalComponent/Navebar.css"
function App() {
  return(
  <div>
  <BrowserRouter>
  <Navebar></Navebar>
    <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/class-com" element={<ClassCom />}></Route>
        <Route path="/login" element={<Login/>}></Route>
        <Route path="/use-state" element={<StateEg />}></Route>
         <Route path="/contact" element={<Contact/>}></Route>
         <Route path="/use-effect" element={<Effect/>}></Route>
         <Route path="/register" element={<Register/>}></Route>
         <Route path="/use-ref "element ={<Ref/>}></Route>
         <route path="/EffectWithAPI "element ={EffectRef}></Route>
         
         



    </Routes>
  </BrowserRouter>
  </div>

  );
}

export default App;