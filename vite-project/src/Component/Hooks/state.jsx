import {useState } from "react";
function StateEg() 
{
    var[a ,changeA] =useState(10);
    return(
        <section>
        <h1>Props Example</h1>
        <h2>After lunch i will change you culprit a ={a}</h2>
        <button onClick={()=>changeA(a+1)}>Change Character</button>
        </section>
        ) 
}
export default StateEg;