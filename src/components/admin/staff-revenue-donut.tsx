"use client";

import React, { useState } from "react";
import { formatPrice } from "@/lib/utils/format";

export interface StaffRevenueSlice {
  id: string;
  name: string;
  revenue: number;
  count: number;
}

const SLICE_COLORS = [
  "#d15b82", // Gül Pembe
  "#8b5cf6", // Mor Vurgu
  "#c88a65", // Rose Gold
  "#9e3957", // Koyu Gül
  "#ec4899", // Fuşya
  "#0ea5e9", // Açık Mavi
];

export function StaffRevenueDonut({
  data,
}: {
  data: StaffRevenueSlice[];
}) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const totalRevenue = data.reduce((sum, item) => sum + item.revenue, 0);

  if (data.length === 0 || totalRevenue <= 0) {
    return null;
  }

  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  let cumulative = 0;

  const slices = data.map((item, idx) => {
    const pct = item.revenue / totalRevenue;
    const dashLength = pct * circumference;
    const offset = -cumulative * circumference;
    cumulative += pct;
    return {
      ...item,
      pct,
      dashLength,
      offset,
      color: SLICE_COLORS[idx % SLICE_COLORS.length],
    };
  });

  const activeSlice = slices.find((s) => s.id === hoveredId) ?? null;

  return (
    <div className="grid gap-6 md:grid-cols-12 items-center rounded-2xl border border-border-subtle bg-muted/25 p-4 sm:p-5">
      {/* SVG Donut */}
      <div className="md:col-span-5 flex items-center justify-center">
        <div className="relative h-48 w-48">
          <svg
            viewBox="0 0 160 160"
            className="h-full w-full -rotate-90"
            role="img"
            aria-label="Personel bazlı ciro dağılımı dairesel grafiği"
          >
            <circle
              cx="80"
              cy="80"
              r={radius}
              fill="none"
              stroke="rgba(145, 72, 98, 0.1)"
              strokeWidth="20"
            />
            {slices.map((slice) => {
              const isHovered = hoveredId === slice.id;
              return (
                <circle
                  key={slice.id}
                  cx="80"
                  cy="80"
                  r={radius}
                  fill="none"
                  stroke={slice.color}
                  strokeWidth={isHovered ? 24 : 20}
                  strokeDasharray={`${slice.dashLength} ${circumference}`}
                  strokeDashoffset={slice.offset}
                  onMouseEnter={() => setHoveredId(slice.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className="transition-all duration-200 cursor-pointer"
                />
              );
            })}
          </svg>

          {/* Center Summary */}
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-5 text-center">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-ink-muted truncate max-w-full">
              {activeSlice ? activeSlice.name : "Toplam Ciro"}
            </span>
            <span className="font-display text-lg font-bold text-ink tabular-nums">
              {formatPrice(activeSlice ? activeSlice.revenue : totalRevenue)}
            </span>
            {activeSlice && (
              <span className="text-[11px] font-semibold text-accent">
                %{Math.round(activeSlice.pct * 100)}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="md:col-span-7 space-y-2">
        {slices.map((slice) => {
          const isHovered = hoveredId === slice.id;
          return (
            <div
              key={slice.id}
              onMouseEnter={() => setHoveredId(slice.id)}
              onMouseLeave={() => setHoveredId(null)}
              className={`flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 transition-colors cursor-pointer ${
                isHovered
                  ? "border-accent/45 bg-surface shadow-xs"
                  : "border-border-subtle/70 bg-surface/70"
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className="h-3 w-3 shrink-0 rounded-full"
                  style={{ backgroundColor: slice.color }}
                />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-ink truncate">
                    {slice.name}
                  </p>
                  <p className="text-[11px] text-ink-muted">
                    {slice.count} işlem • %{Math.round(slice.pct * 100)}
                  </p>
                </div>
              </div>
              <span className="font-display text-sm sm:text-base font-bold text-accent tabular-nums shrink-0">
                {formatPrice(slice.revenue)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
