
import fs from "node:fs";
import path from "node:path";

export async function GET(_, { params }) {
  const slug = (params.slug || []).join("/");
  const base = path.join(process.cwd(), "docs");
  const p = path.join(base, slug);
  if (!p.startsWith(base) || !fs.existsSync(p)) {
    return new Response("Not found", { status: 404 });
  }
  const body = fs.readFileSync(p);
  const ext = path.extname(p);
  const type = ext === ".md" ? "text/markdown; charset=utf-8" : "text/plain; charset=utf-8";
  return new Response(body, { headers: { "Content-Type": type } });
}
