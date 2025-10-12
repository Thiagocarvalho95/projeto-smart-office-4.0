
import Card from "@/components/Card";
import { LineChart } from "@/components/charts/LineChart";
import { Donut } from "@/components/charts/Donut";
import { fetchIot } from "@/lib/fetchIot";

export default async function IotPage() {
  const data = await fetchIot(); // GET /api/iot

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 space-y-6">
      <h1 className="text-2xl font-bold">Módulo 2 — Monitoramento IoT</h1>

      <Card title="Consumo de Energia (kWh)">
        <div className="h-72">
          <LineChart data={data.energy} xKey="t" yKey="kwh" />
        </div>
      </Card>

      <Card title="Temperatura (°C)">
        <div className="h-72">
          <LineChart data={data.temperature} xKey="t" yKey="celsius" />
        </div>
      </Card>

      <Card title="Ocupação de Salas">
        <div className="h-72">
          <Donut data={data.occupancy} nameKey="room" valueKey="people" />
        </div>
      </Card>
    </main>
  );
}
