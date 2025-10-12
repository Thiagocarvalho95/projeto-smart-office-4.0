
import Header from "@/components/Header";
import Kpi from "@/components/Kpi";
import Card from "@/components/Card";
import Link from "next/link";

export default function Page() {
  return (
    <main className="min-h-screen">
      <Header />

      <section className="mx-auto max-w-6xl px-4 py-6 grid gap-4 md:grid-cols-3">
        <Kpi label="Salas Ocupadas" value="7/12" />
        <Kpi label="Consumo (kWh)" value="324" />
        <Kpi label="Temp. Média (°C)" value="23.6" />
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-10 grid gap-4 md:grid-cols-2">
        <Card title="Gerenciamento do Projeto">
          <p className="text-sm opacity-80 mb-4">
            Acompanhe backlog, burndown, KPIs (Velocity, CPI, SPI) e riscos.
          </p>
          <Link href="/projects" className="inline-block rounded-xl bg-white/10 px-4 py-2 hover:bg-white/20 transition">
            Ir para o módulo
          </Link>
        </Card>

        <Card title="Monitoramento IoT">
          <p className="text-sm opacity-80 mb-4">
            Visualize consumo de energia, temperatura e ocupação em tempo quase real.
          </p>
          <Link href="/iot" className="inline-block rounded-xl bg-white/10 px-4 py-2 hover:bg.white/20 transition">
            Ir para o módulo
          </Link>
        </Card>

        <Card title="Análises e Insights">
          <p className="text-sm opacity-80 mb-4">
            Cruze dados do projeto com séries IoT para gerar valor e decisões.
          </p>
          <Link href="/insights" className="inline-block rounded-xl bg-white/10 px-4 py-2 hover:bg-white/20 transition">
            Ir para o módulo
          </Link>
        </Card>

        <Card title="Relatórios com IA">
          <p className="text-sm opacity-80 mb-4">
            Gere relatórios de status e lições aprendidas automaticamente.
          </p>
          <Link href="/reports" className="inline-block rounded-xl bg.white/10 px-4 py-2 hover:bg-white/20 transition">
            Ir para o módulo
          </Link>
        </Card>
      </section>
    </main>
  );
}
