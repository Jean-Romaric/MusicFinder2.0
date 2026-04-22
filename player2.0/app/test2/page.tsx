"use client"
import { useRef, useState } from "react";

export default function Counter() {
  const [compter, setCompter] = useState(0);
  const ref = useRef(0);

  //console.log("ff:"+ compter);
  console.log("render");

  function incrementer() {
    ref.current += 1;        // update immédiate
    setCompter(prev => prev + 1); // update React

    console.log("ref :", ref.current);
    console.log("state :", compter);
  }

  return (
    <div>
      <h1>State : {compter}</h1>
      <h2>Ref : {ref.current}</h2>

      <button onClick={incrementer}>+1</button>
    </div>
  );
}