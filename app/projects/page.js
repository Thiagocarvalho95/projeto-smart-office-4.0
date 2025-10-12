
import Card from "@/components/Card";
import { BarChart } from "@/components/charts/BarChart";

const burndownData = [
  { sprint: "S1", ideal: 100, restante: 90 },
  { sprint: "S2", ideal: 80, restante: 70 },
  { sprint: "S3", ideal: 60, restante: 45 },
  { sprint: "S4", ideal: 40, restante: 25 },
  { sprint: "S5", ideal: 20, restante: 10 },
  { sprint: "S6", ideal: 0, restante: 2 },
];

export default function ProjectsPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8 space-y-6">
      <h1 className="text-2xl font-bold">Módulo 1 — Gerenciamento do Projeto</h1>

      <Card title="Burndown (exemplo)">
        <div className="h-72">
          <BarChart data={burndownData} xKey="sprint" bars={[{ key: "ideal" }, { key: "restante" }]} />
        </div>
      </Card>

      <Card title="KPIs">
        <ul className="list-disc pl-6 text-sm leading-7">
          <li><b>Velocity</b>: 28 pontos/sprint</li>
          <li><b>CPI</b>: 0,95</li>
          <li><b>SPI</b>: 1,02</li>
        </ul>
      </Card>

      <Card title="Backlog & Riscos (placeholder)">
        <p className="text-sm opacity-80">Substitua por sua lista real de User Stories e riscos priorizados.</p>
      </Card>
    </main>
  );
}
