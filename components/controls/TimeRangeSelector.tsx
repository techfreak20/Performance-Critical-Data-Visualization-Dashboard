"use client";

import React, { useState } from "react";
import { Calendar, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const ranges = [
  { label: "Last 24 Hours", value: "24h" },
  { label: "Last 7 Days", value: "7d" },
  { label: "Last 30 Days", value: "30d" },
  { label: "This Year", value: "year" },
];

export default function TimeRangeSelector({ onRangeChange }) {
  const [selectedRange, setSelectedRange] = useState("7d");

  const handleRangeClick = (value) => {
    setSelectedRange(value);
    onRangeChange(value);
  };

  return (
    <Card className="p-4 rounded-2xl shadow-sm border border-gray-200 bg-white">
      <div className="flex items-center gap-2 mb-3">
        <Clock className="w-5 h-5 text-gray-600" />
        <h2 className="text-lg font-semibold">Time Range</h2>
      </div>

      <div className="flex flex-wrap gap-2">
        {ranges.map((range) => (
          <Button
            key={range.value}
            variant={selectedRange === range.value ? "default" : "outline"}
            onClick={() => handleRangeClick(range.value)}
            className={`text-sm rounded-lg ${
              selectedRange === range.value
                ? "bg-blue-600 text-white"
                : "border-gray-300 text-gray-700"
            }`}
          >
            {range.label}
          </Button>
        ))}
      </div>

      <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
        <Calendar className="w-4 h-4" />
        <span>Custom range selection can be added here</span>
      </div>
    </Card>
  );
}