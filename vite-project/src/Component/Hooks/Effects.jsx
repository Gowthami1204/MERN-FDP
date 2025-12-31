/*import { useState } from "react-router-dom";
import { useEffect, useState } from "react";

const Effect = () =>{
    const [fev,statusFev] = useState(true);
    var[a ,changeA] =useState(10);
    const [feverStatus,updateFeverStatus] = useState();
    useEffect(() => {
    if (fev) {
        console.log("i am taking pills to cure Fever");
      updateFeverStatus("Yes, I have fever 🤒");
    } else {
        console.log("i am fine");
      updateFeverStatus("No, I am fine 😊");
    }
  }, [fev]);

  const updateStatus = () => {
    statusFev(!fev);
  };
    return (<>
        <h1>Use Effect Example</h1>
        <h2>Do you have Fever?</h2>
        <h1>{feverStatus}</h1>
        <button onClick={updateStatus}>Update Status</button>
        <h2>After lunch i will change you culprit a ={a}</h2>
        <button onClick={()=>changeA(a+1)}>Change Character</button>
    </>)
}
export default Effect;*/