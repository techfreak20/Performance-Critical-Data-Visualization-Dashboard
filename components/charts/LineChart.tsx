"use client";

import React, { useRef, useEffect, useState } from "react";
import { useDataStream } from "@/hooks/useDataStream";
import useResizeCanvas from "@/hooks/useResizeCanvas";

type LineChartProps = { timeRange: string };

const LineChart: React.FC<LineChartProps> = ({ timeRange }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const { filterData } = useDataStream(1, 10000, 100);
  const data = filterData(timeRange)[0] ?? [];

  useResizeCanvas(canvasRef);

  // ✅ Zoom & Pan
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState(0);

  // ✅ Tooltip
  const [hover, setHover] = useState<{ index: number; value: number } | null>(null);

  // Draw Chart
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d")!;
    const dpr = window.devicePixelRatio || 1;

    const width = canvas.clientWidth;
    const height = canvas.clientHeight;

    // ✅ match pixel resolution to drawing space
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    ctx.clearRect(0, 0, width, height);

    if (!data.length) return;

    // ✅ Visible data slice
    const visibleCount = Math.floor(data.length / scale);
    const startIndex = Math.max(0, Math.floor(offset));
    const endIndex = Math.min(startIndex + visibleCount, data.length);
    const slice = data.slice(startIndex, endIndex);

    const stepX = width / slice.length;

    ctx.beginPath();
    slice.forEach((v, i) => {
      const x = i * stepX;
      const y = height - v * height;
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    });

    ctx.strokeStyle = "#00ffff";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // ✅ Tooltip draw
    if (hover) {
      const { index, value } = hover;
      if (index >= 0 && index < slice.length) {
        const x = index * stepX;
        const y = height - value * height;

        ctx.fillStyle = "#ff006e";
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fill();

        // Tooltip box
        ctx.fillStyle = "rgba(0, 0, 0, 0.75)";
        ctx.fillRect(x + 8, y - 26, 70, 20);

        ctx.fillStyle = "#fff";
        ctx.font = "12px sans-serif";
        ctx.fillText(`v: ${value.toFixed(3)}`, x + 14, y - 12);
      }
    }
  }, [data, scale, offset, hover, timeRange]);

  // ✅ Mouse move → precise tooltip
  const handleMouseMove = (e: React.MouseEvent) => {
    const canvas = canvasRef.current;
    if (!canvas || !data.length) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const width = canvas.clientWidth;

    const visibleCount = Math.floor(data.length / scale);
    const startIndex = Math.floor(offset);
    const count = Math.min(visibleCount, data.length);

    const stepX = width / count;
    const index = Math.floor(x / stepX);

    if (index >= 0 && index < count) {
      const dataIndex = startIndex + index;
      setHover({ index, value: data[dataIndex] });
    } else {
      setHover(null);
    }
  };

  // ✅ Scroll to Zoom (centered on cursor)
  const handleWheel = (e: React.WheelEvent) => {
    const zoomAmount = e.deltaY > 0 ? 1.1 : 0.9;
    const newScale = Math.min(10, Math.max(1, scale * zoomAmount));

    // zoom toward the mouse
    const rect = canvasRef.current!.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const ratio = x / rect.width;

    const visibleCount = data.length / scale;
    const newVisibleCount = data.length / newScale;

    const newOffset = offset + visibleCount * ratio - newVisibleCount * ratio;

    setScale(newScale);
    setOffset(Math.max(0, Math.min(data.length - newVisibleCount, newOffset)));
  };

  // ✅ Pan by dragging
  const dragging = useRef(false);
  const lastX = useRef(0);

  const handleMouseDown = (e: React.MouseEvent) => {
    dragging.current = true;
    lastX.current = e.clientX;
  };

  const handleMouseUp = () => {
    dragging.current = false;
  };

  const handleMouseDrag = (e: React.MouseEvent) => {
    if (!dragging.current) return;

    const dx = e.clientX - lastX.current;
    lastX.current = e.clientX;

    const visibleCount = data.length / scale;
    const move = dx / 8; // ✅ slower, smoother pan

    setOffset((prev) =>
      Math.max(0, Math.min(prev - move, data.length - visibleCount))
    );
  };

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-48 md:h-64 lg:h-72 rounded-lg border"
      onMouseMove={(e) => {
        handleMouseMove(e);
        handleMouseDrag(e);
      }}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onWheel={handleWheel}
    />
  );
};

export default LineChart;
