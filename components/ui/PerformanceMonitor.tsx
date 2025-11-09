"use client";

import React, { useEffect, useState } from "react";

export default function PerformanceMonitor() {
  const [fps, setFps] = useState<number>(0);
  const [memoryMB, setMemoryMB] = useState<number | null>(null);

  useEffect(() => {
    let frameCount = 0;
    let last = performance.now();

    const calculateFPS = () => {
      frameCount++;
      const now = performance.now();
      if (now - last >= 1000) {
        setFps(frameCount);
        frameCount = 0;
        last = now;
      }
      requestAnimationFrame(calculateFPS);
    };

    requestAnimationFrame(calculateFPS);
  }, []);

  useEffect(() => {
    if (performance.memory) {
      const interval = setInterval(() => {
        const used = performance.memory!.usedJSHeapSize / 1024 / 1024;
        setMemoryMB(Math.round(used));
      }, 1000);

      return () => clearInterval(interval);
    }
  }, []);

  return (
    <div className="bg-white border rounded-xl shadow p-4 text-sm">
      <h2 className="font-semibold mb-2">Performance Monitor</h2>
      <p className="text-gray-700">
        <strong>FPS:</strong> {fps}
      </p>
      <p className="text-gray-700">
        <strong>Memory:</strong>{" "}
        {memoryMB !== null ? `${memoryMB} MB` : "Not supported"}
      </p>
    </div>
  );
}
