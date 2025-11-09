"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { SlidersHorizontal } from "lucide-react";

const categories = ["Sales", "Users", "Revenue", "Performance"];
const regions = ["North", "South", "East", "West"];
const statuses = ["Active", "Inactive", "Pending"];

type FilterValues = {
  category: string;
  region: string;
  status: string;
};

type FilterPanelProps = {
  onFilterChange: (filters: FilterValues) => void;
};

export default function FilterPanel({ onFilterChange }: FilterPanelProps) {
  const [selectedCategory, setSelectedCategory] = useState("Sales");
  const [selectedRegion, setSelectedRegion] = useState("North");
  const [selectedStatus, setSelectedStatus] = useState("Active");

  const handleApply = () => {
    onFilterChange({
      category: selectedCategory,
      region: selectedRegion,
      status: selectedStatus,
    });
  };

  return (
    <Card className="w-full max-w-md p-4 rounded-2xl shadow-sm border border-gray-200 bg-white">
      <div className="flex items-center gap-2 mb-3">
        <SlidersHorizontal className="w-5 h-5 text-gray-600" />
        <h2 className="text-lg font-semibold">Filters</h2>
      </div>
      <CardContent className="grid gap-3">
        <div>
          <label className="block text-sm text-gray-600 mb-1">Category</label>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full border rounded-lg px-2 py-1.5"
          >
            {categories.map((cat) => (
              <option key={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-1">Region</label>
          <select
            value={selectedRegion}
            onChange={(e) => setSelectedRegion(e.target.value)}
            className="w-full border rounded-lg px-2 py-1.5"
          >
            {regions.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm text-gray-600 mb-1">Status</label>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="w-full border rounded-lg px-2 py-1.5"
          >
            {statuses.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>

        <Button
          onClick={handleApply}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
        >
          Apply Filters
        </Button>
      </CardContent>
    </Card>
  );
}
