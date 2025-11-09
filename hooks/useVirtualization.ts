import { useMemo } from "react";

export const useVirtualization = (data, startIndex, endIndex) => {
  const visibleData = useMemo(() => {
    return data.slice(startIndex, endIndex);
  }, [data, startIndex, endIndex]);

  return visibleData;
};