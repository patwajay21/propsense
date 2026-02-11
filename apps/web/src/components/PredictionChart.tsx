"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";

import type { Prediction } from "@/lib/types";

export function PredictionChart({ data }: { data: Prediction[] }) {
  const chartData = data.map((item) => ({
    horizon: `${item.horizonYears}y`,
    price: item.predictedPrice
  }));

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#d7d2c7" />
          <XAxis dataKey="horizon" tick={{ fill: "#3b4456" }} />
          <YAxis tick={{ fill: "#3b4456" }} />
          <Tooltip formatter={(value) => [`Rs ${Number(value).toLocaleString()}`, "Predicted"]} />
          <Line type="monotone" dataKey="price" stroke="#45cbb1" strokeWidth={3} dot={{ r: 5 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
