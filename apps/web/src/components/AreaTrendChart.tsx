"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";

export function AreaTrendChart({ data }: { data: number[] }) {
  const chartData = data.map((value, index) => ({
    label: `Q${index + 1}`,
    value
  }));

  return (
    <div className="h-56 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#d7d2c7" />
          <XAxis dataKey="label" tick={{ fill: "#3b4456" }} />
          <YAxis tick={{ fill: "#3b4456" }} />
          <Tooltip formatter={(value) => [`Rs ${Number(value).toLocaleString()}`, "Avg price"]} />
          <Area type="monotone" dataKey="value" stroke="#f4b24d" fill="#f4b24d" fillOpacity={0.2} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
