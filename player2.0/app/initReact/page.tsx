"use client"

import { useState } from "react";


export default function Home() {
  let [index, setIndex] = useState(0);

    function increment() {
        //console.log(0);
        //index = index + 1;

        let newIndex = index + 1; 
        //setIndex(prev => prev + 1);
        setIndex(newIndex); //remplacer la valeur de index par newIndex [remplace la valeur après le re-render]
        console.log("Dans la function newIndex:", newIndex);
        console.log("Dans la function:", index);//0 au premeier click

        //togglePlay(newIndex);
    }
    console.log("Hors de la function:", index); // 

    return (
     <div >
        <h1>{index}</h1>
        <button className="" onClick={increment}>+1</button>
    </div>
  )
}
