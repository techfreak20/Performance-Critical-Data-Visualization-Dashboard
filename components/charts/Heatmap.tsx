"use client";

import React, { useEffect, useRef, useState } from "react";
import { useDataStream } from "@/hooks/useDataStream";
import useResizeCanvas from "@/hooks/useResizeCanvas";

type HeatmapProps = { timeRange: string };

const Heatmap: React.FC<HeatmapProps> = ({ timeRange }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const { filterData } = useDataStream(100, 100, 100);
  const grid = filterData(timeRange);

  useResizeCanvas(canvasRef);

  const [scale, setScale] = useState(1);
  const [offsetX, setOffsetX] = useState(0);
  const [hover, setHover] = useState<{ r: number; c: number; v: number } | null>(null);

  useEffect(() => {
    const c = canvasRef.current!;
    const ctx = c.getContext("2d")!;
    const dpr = window.devicePixelRatio || 1;

    const width = c.clientWidth;
    const height = c.clientHeight;

    c.width = width * dpr;
    c.height = height * dpr;
    ctx.scale(dpr, dpr);

    ctx.clearRect(0, 0, width, height);

    if (!grid.length) return;

    const rows = grid.length;
    const cols = Math.floor(grid[0].length / scale);
    const startCol = Math.floor(offsetX);
    const slice = grid.map((row) => row.slice(startCol, startCol + cols));

    const cellW = width / slice[0].length;
    const cellH = height / rows;

    for (let r = 0; r < rows; r++) {
      for (let cIdx = 0; cIdx < slice[r].length; cIdx++) {
        const v = slice[r][cIdx];
        ctx.fillStyle = valueToColor(v);
        ctx.fillRect(cIdx * cellW, r * cellH, cellW, cellH);
      }
    }

    if (hover) {
      const { r, c, v } = hover;
      const x = c * cellW;
      const y = r * cellH;

      ctx.strokeStyle = "#ff006e";
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, cellW, cellH);

      ctx.fillStyle = "rgba(0,0,0,0.75)";
      ctx.fillRect(x + 4, y - 22, 70, 20);
      ctx.fillStyle = "#fff";
      ctx.fillText(`v:${v.toFixed(3)}`, x + 10, y - 8);
    }
  }, [grid, scale, offsetX, hover, timeRange]);

  const move = (e: React.MouseEvent) => {
    const c = canvasRef.current!;
    const rect = c.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const width = c.clientWidth;
    const height = c.clientHeight;

    const rows = grid.length;
    const cols = Math.floor(grid[0].length / scale);
    const cellW = width / cols;
    const cellH = height / rows;

    const cIdx = Math.floor(x / cellW);
    const rIdx = Math.floor(y / cellH);

    const realCol = Math.floor(offsetX) + cIdx;

    if (
      rIdx >= 0 &&
      rIdx < rows &&
      realCol >= 0 &&
      realCol < grid[0].length
    ) {
      setHover({ r: rIdx, c: cIdx, v: grid[rIdx][realCol] });
    } else {
      setHover(null);
    }
  };

  const wheel = (e: React.WheelEvent) => {
    const zoom = e.deltaY > 0 ? 1.1 : 0.9;
    const newScale = Math.min(10, Math.max(1, scale * zoom));
    setScale(newScale);
  };

  const drag = useRef(false);
  const lastX = useRef(0);

  const down = (e: React.MouseEvent) => {
    drag.current = true;
    lastX.current = e.clientX;
  };

  const up = () => (drag.current = false);

  const dragMove = (e: React.MouseEvent) => {
    if (!drag.current) return;
    const dx = e.clientX - lastX.current;
    lastX.current = e.clientX;

    const visible = grid[0].length / scale;
    setOffsetX((o) =>
      Math.max(0, Math.min(o - dx / 20, grid[0].length - visible))
    );
  };

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-48 md:h-64 lg:h-72 rounded-lg border"
      onMouseMove={(e) => {
        move(e);
        dragMove(e);
      }}
      onMouseDown={down}
      onMouseUp={up}
      onMouseLeave={up}
      onWheel={wheel}
    />
  );
};

export default Heatmap;

function valueToColor(v: number) {
  const h = (1 - v) * 240;
  return `hsl(${h}, 90%, 50%)`;
}
