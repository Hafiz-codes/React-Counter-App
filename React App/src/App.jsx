import "./App.css"
import { useState } from "react";


function App(){
  

 const [count, setCount] = useState(0);
 const [message, setMessage] = useState("");
 
  return(
    <div className="container">
      <div className="counter-box">
      <h1>Counter App</h1>


      <h2>{count}</h2>
      <button className="increase" onClick={() => { setCount(count + 1);
        setMessage("count increases!");
      }}>
        Increase
      </button>

      <button className="decrease" onClick={() =>  {  count > 0 && setCount(count - 1);
        setMessage("count decreases!");
      }}>
        Decrease
      </button>

      <button className="reset" onClick={() => setCount(0)

      }>
        Reset
      </button>
      <p>{message}</p>
      </div>
    </div>

     

  );
}

export default App;
