"use client";

import { useEffect, useState } from "react";

export default function MicVisualizer() {
  const [bars, setBars] = useState(Array(7).fill(10));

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

        // 👉 seulement 7 barres
        const newBars = Array.from(dataArray.slice(0, 7)).map(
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
    <div className="flex items-end gap-2 h-32">
      {bars.map((height, i) => (
        <div
          key={i}
          className="w-3 bg-blue-500 rounded-full transition-all duration-75"
          style={{ height: `${height}px` }}
        />
      ))}
    </div>
  );
}