
"use client";
import { useState } from "react";
import Card from "@/components/Card";

export default function ReportsPage() {
  const [status, setStatus] = useState("");
  const [lessons, setLessons] = useState("");

  const gerarStatus = () => {
    setStatus(
      "Status (exemplo): Projeto no cronograma, SPI 1,02; principais riscos mitigados; próximo marco: deploy do módulo IoT."
    );
  };

  const gerarLicoes = () => {
    setLessons(
      "Lições (exemplo): 1) Automação de testes reduziu retrabalho; 2) Embeds de BI exigem autenticação antecipada; 3) Documentação incremental facilitou a aprovação."
    );
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 space-y-6">
      <h1 className="text-2xl font-bold">Módulo 4 — Relatórios com IA</h1>

      <Card title="Gerar Relatório de Status">
        <button onClick={gerarStatus} className="rounded-xl bg-white/10 px-4 py-2 hover:bg-white/20 transition">
          Gerar
        </button>
        {status && <p className="mt-3 text-sm opacity-90">{status}</p>}
      </Card>

      <Card title="Gerar Lições Aprendidas">
        <button onClick={gerarLicoes} className="rounded-xl bg-white/10 px-4 py-2 hover:bg-white/20 transition">
          Gerar
        </button>
        {lessons && <p className="mt-3 text-sm opacity-90">{lessons}</p>}
      </Card>
    </main>
  );
}
