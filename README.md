
# Smart Office 4.0 — Skeleton (Next.js + Tailwind)

Monorepo (single app) base para o projeto final. Inclui:
- Next.js (App Router)
- Tailwind CSS
- Recharts (gráficos)
- API route simples que serve dados simulados (`/api/iot`)

## Como rodar

1) Instale as dependências:
```
npm install
```
2) Inicie o servidor de desenvolvimento:
```
npm run dev
```
Abra http://localhost:5173

## Estrutura

```
app/                # páginas (App Router)
  page.js           # Home (atalhos e KPIs)
  iot/page.js       # Módulo 2: Monitoramento IoT
  projects/page.js  # Módulo 1: Gerenciamento do Projeto
  insights/page.js  # Módulo 3: Análises e Insights
  reports/page.js   # Módulo 4: Relatórios com IA
  api/iot/route.js  # API com dados simulados

components/
  Header.jsx
  Card.jsx
  Kpi.jsx
  charts/BarChart.jsx
  charts/LineChart.jsx
  charts/Donut.jsx

public/data/sample_iot.json  # dados simulados
lib/fetchIot.js              # helper p/ consumir a API
```

## Próximos passos
- Conectar os dados reais/CSV gerado pelo Python.
- Embedar dashboards (Power BI/Tableau) nas páginas correspondentes.
- Implementar a geração de relatórios (pode ser placeholder chamando uma API).
