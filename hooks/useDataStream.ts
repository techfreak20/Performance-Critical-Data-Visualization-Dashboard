"use client";
import { useState, useEffect, useMemo } from "react";

export function useDataStream(rows: number, cols: number, interval: number) {
  const [data, setData] = useState<number[][]>(
    Array.from({ length: rows }, () =>
      Array.from({ length: cols }, () => Math.random())
    )
  );

  useEffect(() => {
    const id = setInterval(() => {
      setData(prev =>
        prev.map(row => [...row.slice(1), Math.random()])
      );
    }, interval);

    return () => clearInterval(id);
  }, [rows, cols, interval]);

  // ✅ Expose helpers for charts
  const filterData = (range: string) => {
    if (!data[0]) return [[]];

    const row = data[0];
    switch (range) {
      case "1h":  return [row.slice(-600)];      // last 600 points
      case "24h": return [row.slice(-2000)];     // last 2000 points
      case "7d":  return [row.slice(-5000)];     // last 5000 points
      default:    return [row];
    }
  };

  return { data, filterData };
}
