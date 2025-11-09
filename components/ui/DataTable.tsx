"use client";

import React, { useState, useMemo } from "react";

type DataTableProps = {
  data: Array<{ [key: string]: any }>; // generic row format
  pageSize?: number;
};

const DataTable: React.FC<DataTableProps> = ({ data, pageSize = 20 }) => {
  const [page, setPage] = useState(0);

  const totalPages = Math.ceil(data.length / pageSize);

  // Only render visible rows
  const rows = useMemo(() => {
    const start = page * pageSize;
    return data.slice(start, start + pageSize);
  }, [page, pageSize, data]);

  if (!data || data.length === 0) {
    return (
      <div className="w-full p-6 text-center text-gray-500 border rounded-xl">
        No data available
      </div>
    );
  }

  const columns = Object.keys(data[0]);

  return (
    <div className="w-full bg-white border rounded-xl shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left border-collapse">
          <thead className="bg-gray-100 text-gray-700 border-b">
            <tr>
              {columns.map((col) => (
                <th key={col} className="px-4 py-2 text-sm font-semibold">
                  {col}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {rows.map((row, idx) => (
              <tr
                key={idx}
                className="border-b hover:bg-gray-50 transition-colors"
              >
                {columns.map((col) => (
                  <td
                    key={col}
                    className="px-4 py-2 text-sm text-gray-700 whitespace-nowrap"
                  >
                    {String(row[col])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      <div className="flex justify-between items-center p-3 bg-gray-50">
        <button
          onClick={() => setPage((p) => Math.max(p - 1, 0))}
          className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 text-sm"
          disabled={page === 0}
        >
          Prev
        </button>

        <span className="text-sm text-gray-600">
          Page {page + 1} of {totalPages}
        </span>

        <button
          onClick={() => setPage((p) => Math.min(p + 1, totalPages - 1))}
          className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 text-sm"
          disabled={page + 1 >= totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default DataTable;
