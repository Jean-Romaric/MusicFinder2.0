"use client";

import { useEffect, useRef, useState } from "react";

export default function MicVisualizer() {
  const [bars, setBars] = useState(Array(20).fill(10));
  const audioRef = useRef(null);

  useEffect(() => {
    async function startMic() {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
      });

      const audioContext = new AudioContext();
      const source = audioContext.createMediaStreamSource(stream);
      const analyser = audioContext.createAnalyser();

      analyser.fftSize = 64;

      source.connect(analyser);

      const dataArray = new Uint8Array(analyser.frequencyBinCount);

      const update = () => {
        analyser.getByteFrequencyData(dataArray);

        const newBars = Array.from(dataArray.slice(0, 20)).map(
          (v) => (v / 255) * 100
        );

        setBars(newBars);

        requestAnimationFrame(update);
      };

      update();
    }

    startMic();
  }, []);

  return (
    <div className="flex items-end gap-1 h-32">
      {bars.map((height, i) => (
        <div
          key={i}
          className="w-2 bg-blue-500 rounded-full transition-all duration-75"
          style={{ height: `${height}px` }}
        />
      ))}
    </div>
  );
}