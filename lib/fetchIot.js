
export async function fetchIot() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ""}/api/iot`, { cache: "no-store" });
  if (!res.ok) throw new Error("Falha ao carregar dados IoT");
  return res.json();
}
