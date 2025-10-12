
import Card from "@/components/Card";

export default function BIPage() {
  const powerBi = process.env.NEXT_PUBLIC_POWERBI_URL;
  const tableau = process.env.NEXT_PUBLIC_TABLEAU_URL;

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 space-y-6">
      <h1 className="text-2xl font-bold">Dashboards de BI</h1>

      <Card title="Power BI (progresso do projeto)">
        {powerBi ? (
          <iframe src={powerBi} className="w-full h-[600px] rounded-xl border border-white/10" allowFullScreen />
        ) : (
          <p className="text-sm opacity-80">Defina <code>NEXT_PUBLIC_POWERBI_URL</code> no .env.local com o link público do seu relatório.</p>
        )}
      </Card>

      <Card title="Tableau (sensores IoT)">
        {tableau ? (
          <iframe src={tableau} className="w-full h-[600px] rounded-xl border border-white/10" allowFullScreen />
        ) : (
          <p className="text-sm opacity-80">Defina <code>NEXT_PUBLIC_TABLEAU_URL</code> no .env.local com o link público do seu painel.</p>
        )}
      </Card>
    </main>
  );
}
