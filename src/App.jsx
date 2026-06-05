import "./App.css";
import { useState } from "react";
function App() {
  let [count , setCount ] = useState(0);

  function increment(){
    setCount(count = count + 1)
  }
  function Decrement(){
    setCount(count = count - 1)
  }
  function reset(){
    setCount(count = count * 0)
  }
  return (
    
    <>
      <div className="min-h-screen bg-[#0F172A] flex items-center justify-center">
        <div className="bg-[#1E293B] flex flex-col rounded-2xl h-40 w-80 gap-10 justify-center shadow-2xl shadow-black ">
          <h1 className="text-center text-2xl text-white">{count} </h1>
          <div className="flex justify-between text-white p-5">
            <button className="cursor-pointer hover:bg-blue-950 h-8 w-20 duration-200 rounded-2xl" onClick={increment}>increment</button>
            <button className="cursor-pointer hover:bg-blue-950 h-8 w-20 duration-200 rounded-2xl" onClick={Decrement}>Decrement</button>
            <button className="cursor-pointer hover:bg-blue-950 h-8 w-20 duration-200 rounded-2xl" onClick={reset}>Reset</button>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
