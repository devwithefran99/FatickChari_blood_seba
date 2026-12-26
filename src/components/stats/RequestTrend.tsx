"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useState } from "react";
import FilterBar from "@/components/ui/FilterBar";
import Notice from "@/components/ui/Notice";
import { api } from "@/lib/api";
import type { TrendPoint, TrendRange } from "@/lib/types";

const ranges: { value: TrendRange; label: string }[] = [
  { value: "daily", label: "Daily" },
  { value: "weekly", label: "Weekly" },
  { value: "monthly", label: "Monthly" },
];

const captions: Record<TrendRange, string> = {
  daily: "New requests per day, last 14 days",
  weekly: "New requests per week, last 8 weeks",
  monthly: "New requests per month, last 6 months",
};

const formats: Record<TrendRange, Intl.DateTimeFormatOptions> = {
  daily: { day: "numeric", month: "short" },
  weekly: { day: "numeric", month: "short" },
  monthly: { month: "short", year: "numeric" },
};

/** Rounds up to a value that splits into four whole-number steps. */
const axisMax = (highest: number) => {
  const step = Math.max(1, highest / 4);
  const magnitude = 10 ** Math.floor(Math.log10(step));
  const nice = [1, 2, 5, 10].find((factor) => factor * magnitude >= step)!;
  return nice * magnitude * 4;
};

export default function RequestTrend() {
  const [range, setRange] = useState<TrendRange>("daily");
  const { data, error } = useQuery({
    queryKey: ["stats", "trend", range],
    // The range travels with the points, so old bars keep their own labels while loading.
    queryFn: async () => ({
      range,
      points: await api<TrendPoint[]>(`/stats/requests?range=${range}`),
    }),
    placeholderData: keepPreviousData,
  });

  const shown = data?.range ?? range;
  const points = data?.points ?? [];
  const max = axisMax(Math.max(0, ...points.map((point) => point.count)));
  const format = new Intl.DateTimeFormat("en-GB", { ...formats[shown], timeZone: "UTC" });
  const labelOf = (point: TrendPoint) =>
    `${shown === "weekly" ? "Week of " : ""}${format.format(new Date(point.start))}`;

  return (
    <section className="border-base-300 bg-base-100 rounded-box border p-6">
      <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold">Donation requests over time</h2>
          <p>{captions[shown]}</p>
        </div>
        <FilterBar label="Time range" options={ranges} value={range} onChange={setRange} />
      </div>

      {error ? (
        <Notice title={error.message} />
      ) : !data ? (
        <div className="skeleton h-64" aria-label="Loading chart" />
      ) : (
        <div className="grid grid-cols-[auto_1fr] gap-x-3">
          <div className="flex h-56 flex-col justify-between text-right text-sm" aria-hidden="true">
            {[4, 3, 2, 1, 0].map((step) => (
              <span key={step} className="-my-2.5 tabular-nums">
                {(max / 4) * step}
              </span>
            ))}
          </div>
          <div className="relative h-56">
            <div className="absolute inset-0 flex flex-col justify-between" aria-hidden="true">
              {[4, 3, 2, 1, 0].map((step) => (
                <span key={step} className="border-base-300 h-0 border-t" />
              ))}
            </div>
            <ul className="relative flex h-full items-end">
              {points.map((point) => (
                <li
                  key={point.start}
                  tabIndex={0}
                  aria-label={`${labelOf(point)}: ${point.count} requests`}
                  className="group relative flex h-full flex-1 items-end justify-center px-0.5 outline-none"
                >
                  <span
                    className="bg-primary group-hover:bg-neutral group-focus-visible:bg-neutral w-full max-w-8 rounded-t-sm"
                    style={{ height: `${(point.count / max) * 100}%` }}
                  />
                  <span
                    role="tooltip"
                    className="bg-neutral pointer-events-none absolute bottom-full z-10 mb-1 hidden rounded-md px-3 py-1.5 text-center text-sm whitespace-nowrap text-white group-hover:block group-focus-visible:block group-first:left-0 group-last:right-0"
                  >
                    <strong>{point.count}</strong>
                    <br />
                    {labelOf(point)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-start-2 mt-2 flex text-sm" aria-hidden="true">
            {points.map((point, index) => (
              <span
                key={point.start}
                className={`flex-1 text-center ${
                  // 14 daily labels do not fit, so every third one is written.
                  shown === "daily" && index % 3 !== 1 ? "invisible" : ""
                } ${shown === "daily" ? "w-0 whitespace-nowrap [text-indent:-1rem]" : ""}`}
              >
                {format.format(new Date(point.start))}
              </span>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
