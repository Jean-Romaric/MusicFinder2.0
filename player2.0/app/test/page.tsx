"use client";

import React, { useState } from 'react';

export default function ToggleComponent() {
  // Initialize with false
  const [isOn, setIsOn] = useState(false);

  // Directly set to a specific value
  const turnOn = () => setIsOn(true);
  
  // Toggle the value (negation)
  const toggle = () => setIsOn(prev => !prev);



  function togglePlay() {
  const audio = audioRef.current;

  if (!isPlay) {
    audio.src = "https://www.dropbox.com/s/zp1xfir101y4sc3/happier.mp3?raw=1";
    audio.play();
    setIsPlay(true);
  } else {
    audio.pause();
    setIsPlay(false);
  }
}


  return (
    <button onClick={toggle}>
      {isOn ? 'ON' : 'OFF'}
    </button>
  );
}
