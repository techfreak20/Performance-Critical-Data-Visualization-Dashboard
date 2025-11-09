"use client";

import React, { useRef, useEffect, useState } from "react";
import { useDataStream } from "@/hooks/useDataStream";
import useResizeCanvas from "@/hooks/useResizeCanvas";

type BarChartProps = { timeRange: string };

const BarChart: React.FC<BarChartProps> = ({ timeRange }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const { filterData } = useDataStream(1, 10000, 100);
  const data = filterData(timeRange)[0] ?? [];

  useResizeCanvas(canvasRef);

  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState(0);
  const [hover, setHover] = useState<{ index: number; value: number } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const dpr = window.devicePixelRatio || 1;

    const width = canvas.clientWidth;
    const height = canvas.clientHeight;

    // ✅ IMPORTANT FIX: Prevent repeated scaling distortion
    ctx.setTransform(1, 0, 0, 1, 0, 0);

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    ctx.clearRect(0, 0, width, height);

    if (!data.length) return;

    const visible = Math.floor(data.length / scale);
    const start = Math.floor(offset);
    const slice = data.slice(start, start + visible);

    const barW = width / slice.length;

    slice.forEach((v, i) => {
      const x = i * barW;
      const barH = v * height;
      ctx.fillStyle = hover?.index === i ? "#22c55e" : "#4ade80";
      ctx.fillRect(x, height - barH, barW, barH);
    });

    if (hover) {
      const { index, value } = hover;
      const x = index * barW;
      const y = height - value * height;

      ctx.fillStyle = "black";
      ctx.fillRect(x + 6, y - 24, 70, 20);
      ctx.fillStyle = "white";
      ctx.fillText(`v: ${value.toFixed(3)}`, x + 10, y - 10);
    }
  }, [data, scale, offset, hover, timeRange]);

  const move = (e: React.MouseEvent) => {
    const c = canvasRef.current!;
    const rect = c.getBoundingClientRect();
    const x = e.clientX - rect.left;

    const width = c.clientWidth;
    const visible = Math.floor(data.length / scale);
    const start = Math.floor(offset);

    const barW = width / visible;
    const index = Math.floor(x / barW);

    if (index >= 0 && index < visible) {
      const realIdx = start + index;
      setHover({ index, value: data[realIdx] });
    } else {
      setHover(null);
    }
  };

  const wheel = (e: React.WheelEvent) => {
    const zoom = e.deltaY > 0 ? 1.1 : 0.9;
    const newScale = Math.min(10, Math.max(1, scale * zoom));
    setScale(newScale);
  };

  const dragging = useRef(false);
  const lastX = useRef(0);

  const down = (e: React.MouseEvent) => {
    dragging.current = true;
    lastX.current = e.clientX;
  };

  const up = () => (dragging.current = false);

  const drag = (e: React.MouseEvent) => {
    if (!dragging.current) return;
    const dx = e.clientX - lastX.current;
    lastX.current = e.clientX;

    const visible = data.length / scale;
    setOffset((o) =>
      Math.max(0, Math.min(o - dx / 10, data.length - visible))
    );
  };

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-48 md:h-64 lg:h-72 rounded-lg border"
      onMouseMove={(e) => {
        move(e);
        drag(e);
      }}
      onMouseDown={down}
      onMouseUp={up}
      onMouseLeave={up}
      onWheel={wheel}
    />
  );
};

export default BarChart;
