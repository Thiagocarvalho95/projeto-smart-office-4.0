
"use client";
import { ResponsiveContainer, PieChart, Pie, Tooltip, Cell } from "recharts";

export function Donut({ data, nameKey, valueKey }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie data={data} dataKey={valueKey} nameKey={nameKey} innerRadius={"60%"} outerRadius={"85%"} />
        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
  );
}
