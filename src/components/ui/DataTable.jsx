"use client";

import { useState } from "react";

export default function DataTable({
  columns,
  data,
  totalItems,
  itemsPerPage = 10,
}) {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = totalItems ? Math.ceil(totalItems / itemsPerPage) : 1;

  const handlePrev = () => setCurrentPage((p) => Math.max(1, p - 1));
  const handleNext = () => setCurrentPage((p) => Math.min(totalPages, p + 1));

  return (
    <div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-separate border-spacing-y-2">
          <thead>
            <tr className="text-[10px] font-bold uppercase tracking-widest text-stone-500">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={`px-6 py-3 ${
                    col.align === "center"
                      ? "text-center"
                      : col.align === "right"
                      ? "text-right"
                      : ""
                  }`}
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, idx) => (
              <tr
                key={idx}
                className="bg-surface-container-lowest hover:bg-stone-50 transition-colors group"
              >
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className={`px-6 py-5 ${
                      col.align === "center"
                        ? "text-center"
                        : col.align === "right"
                        ? "text-right"
                        : ""
                    }`}
                  >
                    {col.render
                      ? col.render(row[col.key], row)
                      : row[col.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalItems && (
        <div className="flex items-center justify-between pt-6">
          <p className="text-xs font-medium text-stone-500">
            Showing {(currentPage - 1) * itemsPerPage + 1}-
            {Math.min(currentPage * itemsPerPage, totalItems)} of {totalItems}
          </p>
          <div className="flex gap-2">
            <button
              onClick={handlePrev}
              disabled={currentPage === 1}
              className="w-8 h-8 flex items-center justify-center border border-stone-200 text-stone-400 hover:border-black hover:text-black transition-all disabled:opacity-30"
            >
              <span className="material-symbols-outlined text-sm">
                chevron_left
              </span>
            </button>
            {Array.from({ length: Math.min(totalPages, 3) }, (_, i) => (
              <button
                key={i + 1}
                onClick={() => setCurrentPage(i + 1)}
                className={`w-8 h-8 flex items-center justify-center text-xs font-bold ${
                  i + 1 === currentPage
                    ? "bg-black text-white"
                    : "border border-stone-200 hover:bg-stone-50"
                }`}
              >
                {i + 1}
              </button>
            ))}
            <button
              onClick={handleNext}
              disabled={currentPage === totalPages}
              className="w-8 h-8 flex items-center justify-center border border-stone-200 text-stone-400 hover:border-black hover:text-black transition-all disabled:opacity-30"
            >
              <span className="material-symbols-outlined text-sm">
                chevron_right
              </span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
