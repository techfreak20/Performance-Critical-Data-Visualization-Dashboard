"use client";

import React, { useState } from "react";
import FilterPanel from "@/components/controls/FilterPanel";
import TimeRangeSelector from "@/components/controls/TimeRangeSelector";
import LineChart from "@/components/charts/LineChart";
import BarChart from "@/components/charts/BarChart";
import ScatterPlot from "@/components/charts/ScatterPlot";
import Heatmap from "@/components/charts/Heatmap";
import PerformanceMonitor from "@/components/ui/PerformanceMonitor";

export default function DashboardPage() {
  const [filters, setFilters] = useState({});
  const [timeRange, setTimeRange] = useState("7d");

  return (
    <div className="w-full min-h-screen bg-gray-50 p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-4 gap-6">

      {/* LEFT PANEL */}
      <aside className="col-span-1 space-y-6 w-full">
        <FilterPanel onFilterChange={setFilters} />
        <TimeRangeSelector onRangeChange={setTimeRange} />
        <PerformanceMonitor />
      </aside>

      {/* MAIN CHARTS */}
      <main className="col-span-3 space-y-6 w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

          <div className="bg-white rounded-2xl shadow-sm p-4">
            <h2 className="text-lg font-semibold mb-2">Live Line Chart</h2>
            <LineChart timeRange={timeRange} />
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-4">
            <h2 className="text-lg font-semibold mb-2">Bar Chart</h2>
            <BarChart timeRange={timeRange} />
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-4">
            <h2 className="text-lg font-semibold mb-2">Scatter Plot</h2>
            <ScatterPlot timeRange={timeRange} />
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-4">
            <h2 className="text-lg font-semibold mb-2">Heatmap</h2>
            <Heatmap timeRange={timeRange} />
          </div>
        </div>
      </main>
    </div>
  );
}
