import React, { useState } from "react";

const Calculator = () => {
  const [data,setdata]=useState("");
const getValue=(event)=>{

  setdata(data.concat( event.target.value) )
 
}
  const calculation=()=>{
    setdata(eval(data).toString())
  }
    const back=()=>{
setdata(data.slice(0,-1))
  }
    const clear=()=>{
setdata("")
  }




  return (
    <>
      <div className="flex justify-center items-center min-h-screen bg-gray-100">
        <div className="bg-white shadow-2xl rounded-2xl p-6 w-80">
          {/* Display */}
          <div className="mb-4">
            <input
            value={data}
              type="text"
              placeholder="0"
              className="w-full text-right text-2xl font-semibold p-3 border rounded-lg bg-gray-50 focus:outline-none"
              readOnly
            />
          </div>

          {/* Buttons */}
          <div className="grid grid-cols-4 gap-3">
            <button onClick={getValue} value="(" className="bg-gray-200 p-3 rounded-lg font-bold hover:bg-gray-300">(</button>
            <button onClick={getValue} value=")" className="bg-gray-200 p-3 rounded-lg font-bold hover:bg-gray-300">)</button>
            <button onClick={getValue} value="%" className="bg-gray-200 p-3 rounded-lg font-bold hover:bg-gray-300">%</button>
            <button onClick={clear} className="bg-red-400 text-white p-3 rounded-lg font-bold hover:bg-red-500">AC</button>

            <button onClick={getValue} value="7" className="bg-gray-100 p-3 rounded-lg font-bold hover:bg-gray-200">7</button>
            <button onClick={getValue} value="8" className="bg-gray-100 p-3 rounded-lg font-bold hover:bg-gray-200">8</button>
            <button onClick={getValue} value="9" className="bg-gray-100 p-3 rounded-lg font-bold hover:bg-gray-200">9</button>
            <button onClick={getValue} value="*" className="bg-blue-500 text-white p-3 rounded-lg font-bold hover:bg-blue-600">*</button>

            <button onClick={getValue} value="4" className="bg-gray-100 p-3 rounded-lg font-bold hover:bg-gray-200">4</button>
            <button onClick={getValue} value="5" className="bg-gray-100 p-3 rounded-lg font-bold hover:bg-gray-200">5</button>
            <button onClick={getValue} value="6" className="bg-gray-100 p-3 rounded-lg font-bold hover:bg-gray-200">6</button>
            <button onClick={getValue} value="-" className="bg-blue-500 text-white p-3 rounded-lg font-bold hover:bg-blue-600">-</button>

            <button onClick={getValue} value="1" className="bg-gray-100 p-3 rounded-lg font-bold hover:bg-gray-200">1</button>
            <button onClick={getValue} value="2" className="bg-gray-100 p-3 rounded-lg font-bold hover:bg-gray-200">2</button>
            <button onClick={getValue} value="3" className="bg-gray-100 p-3 rounded-lg font-bold hover:bg-gray-200">3</button>
            <button onClick={getValue} value="+" className="bg-blue-500 text-white p-3 rounded-lg font-bold hover:bg-blue-600">+</button>

            <button onClick={getValue} value="0" className=" bg-gray-100 p-3 rounded-lg font-bold hover:bg-gray-200">0</button>
            <button onClick={back} className="bg-yellow-400 text-white p-3 rounded-lg font-bold hover:bg-yellow-500">Back</button>
            <button onClick={calculation} className="bg-green-500 text-white p-3 rounded-lg font-bold hover:bg-green-600">=</button>
            <button onClick={getValue} value="/" className="bg-blue-500 text-white p-3 rounded-lg font-bold hover:bg-blue-600">/</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Calculator;
