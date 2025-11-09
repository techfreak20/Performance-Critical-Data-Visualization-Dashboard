"use client";

import React, { useRef, useEffect, useState } from "react";
import { useDataStream } from "@/hooks/useDataStream";
import useResizeCanvas from "@/hooks/useResizeCanvas";

type ScatterPlotProps = { timeRange: string };

const ScatterPlot: React.FC<ScatterPlotProps> = ({ timeRange }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const { filterData } = useDataStream(1, 10000, 100);
  const data = filterData(timeRange)[0] ?? [];

  useResizeCanvas(canvasRef);

  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState(0);
  const [hover, setHover] = useState<{ index: number; value: number } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    const dpr = window.devicePixelRatio || 1;

    const width = canvas.clientWidth;
    const height = canvas.clientHeight;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, width, height);

    if (!data.length) return;

    const visibleCount = Math.floor(data.length / scale);
    const start = Math.floor(offset);
    const end = Math.min(start + visibleCount, data.length);
    const slice = data.slice(start, end);

    const stepX = width / slice.length;

    ctx.fillStyle = "#38bdf8";
    slice.forEach((v, i) => {
      const x = i * stepX;
      const y = height - v * height;
      ctx.beginPath();
      ctx.arc(x, y, 1.5, 0, Math.PI * 2);
      ctx.fill();
    });

    // ✅ Tooltip
    if (hover) {
      const { index, value } = hover;
      if (slice[index] !== undefined) {
        const x = index * stepX;
        const y = height - value * height;

        ctx.fillStyle = "#ff006e";
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "rgba(0,0,0,0.75)";
        ctx.fillRect(x + 8, y - 26, 60, 20);
        ctx.fillStyle = "#fff";
        ctx.fillText(`v: ${value.toFixed(3)}`, x + 14, y - 12);
      }
    }
  }, [data, scale, offset, hover, timeRange]);

  const handleMove = (e: React.MouseEvent) => {
    const c = canvasRef.current!;
    const rect = c.getBoundingClientRect();
    const x = e.clientX - rect.left;

    const width = c.clientWidth;
    const visible = Math.floor(data.length / scale);
    const start = Math.floor(offset);
    const count = Math.min(visible, data.length);

    const stepX = width / count;
    const index = Math.floor(x / stepX);

    if (index >= 0 && index < count) {
      const realIndex = start + index;
      setHover({ index, value: data[realIndex] });
    } else {
      setHover(null);
    }
  };

  const handleWheel = (e: React.WheelEvent) => {
    const zoom = e.deltaY > 0 ? 1.1 : 0.9;
    const newScale = Math.min(10, Math.max(1, scale * zoom));

    const rect = canvasRef.current!.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const ratio = x / rect.width;

    const visible = data.length / scale;
    const newVisible = data.length / newScale;

    const newOffset = offset + visible * ratio - newVisible * ratio;

    setScale(newScale);
    setOffset(Math.max(0, Math.min(data.length - newVisible, newOffset)));
  };

  const dragging = useRef(false);
  const lastX = useRef(0);

  const handleDown = (e: React.MouseEvent) => {
    dragging.current = true;
    lastX.current = e.clientX;
  };

  const handleUp = () => {
    dragging.current = false;
  };

  const handleDrag = (e: React.MouseEvent) => {
    if (!dragging.current) return;
    const dx = e.clientX - lastX.current;
    lastX.current = e.clientX;

    const visible = data.length / scale;

    setOffset((o) =>
      Math.max(0, Math.min(o - dx / 8, data.length - visible))
    );
  };

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-48 md:h-64 lg:h-72 rounded-lg border"
      onMouseMove={(e) => {
        handleMove(e);
        handleDrag(e);
      }}
      onMouseDown={handleDown}
      onMouseUp={handleUp}
      onMouseLeave={handleUp}
      onWheel={handleWheel}
    />
  );
};

export default ScatterPlot;
