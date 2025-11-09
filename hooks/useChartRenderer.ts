import { useMemo } from "react";
import dynamic from "next/dynamic";

type ChartType = "bar" | "line" | "scatter" | "heatmap";

export const useChartRenderer = (chartType: ChartType) => {
  const ChartComponent = useMemo(() => {
    switch (chartType) {
      case "bar":
        return dynamic(() => import("@/components/charts/BarChart"));
      case "line":
        return dynamic(() => import("@/components/charts/LineChart"));
      case "scatter":
        return dynamic(() => import("@/components/charts/ScatterPlot"));
      case "heatmap":
        return dynamic(() => import("@/components/charts/Heatmap"));
      default:
        return null;
    }
  }, [chartType]);

  return ChartComponent;
};
