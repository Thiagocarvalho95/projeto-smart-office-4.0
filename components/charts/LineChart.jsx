
"use client";
import { ResponsiveContainer, LineChart as L, Line, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

export function LineChart({ data, xKey, yKey }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <L data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey={xKey} />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey={yKey} dot={false} />
      </L>
    </ResponsiveContainer>
  );
}
