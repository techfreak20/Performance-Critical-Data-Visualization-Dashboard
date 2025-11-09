import { useEffect, useState } from "react";

export const usePerformanceMonitor = () => {
  const [fps, setFps] = useState(0);

  useEffect(() => {
    let frameCount = 0;
    let startTime = performance.now();

    const measureFPS = () => {
      frameCount++;
      const now = performance.now();
      const elapsed = now - startTime;

      if (elapsed >= 1000) {
        setFps(frameCount);
        frameCount = 0;
        startTime = now;
      }
      requestAnimationFrame(measureFPS);
    };

    const id = requestAnimationFrame(measureFPS);
    return () => cancelAnimationFrame(id);
  }, []);

  return { fps };
};