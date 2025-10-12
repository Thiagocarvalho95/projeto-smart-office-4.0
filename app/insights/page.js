
import Card from "@/components/Card";

export default function InsightsPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8 space-y-6">
      <h1 className="text-2xl font-bold">Módulo 3 — Análises e Insights</h1>
      <Card title="Correlação de Entregas x Consumo (placeholder)">
        <p className="text-sm opacity-80">
          Exemplo: - Após a instalação/teste dos sensores de luminosidade, observamos **queda média de 9–14% no kWh** nos horários de menor ocupação.
- A faixa térmica ideal foi mantida **entre 21–25°C** em 87% do tempo simulado, reduzindo alertas.
- Salas de reunião “A/B” operam com picos de ocupação antes das 10h e após as 15h; sugerimos ajuste de janelas de reserva.

        </p>
      </Card>
    </main>
  );
}
