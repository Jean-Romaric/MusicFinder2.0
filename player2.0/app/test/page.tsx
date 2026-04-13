"use client";

import React, { useState } from 'react';

export default function ToggleComponent() {
  // Initialize with false
  const [isOn, setIsOn] = useState(false);

  // Directly set to a specific value
  const turnOn = () => setIsOn(true);
  
  // Toggle the value (negation)
  const toggle = () => setIsOn(prev => !prev);



  return (
    <button onClick={toggle}>
      {isOn ? 'ON' : 'OFF'}
    </button>
  );
}
