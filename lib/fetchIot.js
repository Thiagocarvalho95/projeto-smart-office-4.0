export async function fetchIot() {
  const base =
    typeof window !== "undefined"
      ? ""
      : process.env.NEXT_PUBLIC_BASE_URL?.replace(/\/+$/, "") ||
        (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:5173");

  const url = `${base}/api/iot`;
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error(`Falha ao carregar dados IoT (${res.status})`);
  return res.json();
}
