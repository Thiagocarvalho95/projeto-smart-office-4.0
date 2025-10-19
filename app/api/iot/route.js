// app/api/iot/route.js
import { NextResponse } from "next/server";
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { parse } from "csv-parse/sync";

function readCsv(name) {
  const filePath = join(process.cwd(), "public", "data", `${name}.csv`);
  if (!existsSync(filePath)) {
    throw new Error(`Arquivo CSV não encontrado: ${filePath}`);
  }
  const content = readFileSync(filePath, "utf8");
  const rows = parse(content, { columns: true, skip_empty_lines: true, trim: true });
  return rows;
}

export async function GET() {
  try {
    // lê public/data/occupancy.csv
    const rows = readCsv("occupancy");

    const data = rows.map((r) => ({
      timestamp: r.timestamp,
      room: r.room ?? "N/A",
      occupancy: Number(r.occupancy ?? 0),
      lumens: Number(r.lumens ?? 0),
      temperature: Number(r.temperature ?? 0),
    }));

    return NextResponse.json({ ok: true, data });
  } catch (e) {
    return NextResponse.json({ ok: false, error: String(e?.message ?? e) }, { status: 500 });
  }
}
