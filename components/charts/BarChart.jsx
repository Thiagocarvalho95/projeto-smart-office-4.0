
"use client";
import { ResponsiveContainer, BarChart as B, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

export function BarChart({ data, xKey, bars }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <B data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey={xKey} />
        <YAxis />
        <Tooltip />
        {bars?.map((b, i) => (
          <Bar key={i} dataKey={b.key} />
        ))}
      </B>
    </ResponsiveContainer>
  );
}
