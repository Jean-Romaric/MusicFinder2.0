"use client";
import { useEffect } from "react";

export default function Home() {

  useEffect(() => {
    const timer = setInterval(() => {
      console.log("tick");
    }, 1000);

    return () => {
      clearInterval(timer);
      console.log("cleanup");
    };
  }, []);

  return <h1>Timer</h1>;
}