# Tabela de Riscos (10 itens)

| ID | Risco                                   | Prob. | Impacto | Mitigação                                    | Dono     | Status  |
|----|-----------------------------------------|:-----:|:-------:|----------------------------------------------|----------|---------|
| R1 | Atraso na instalação dos sensores       |  Alta |  Alto   | Plano B de fornecedor / buffer de cronograma | Josias   | Aberto  |
| R2 | Incompatibilidade com rede existente    |  Média|  Alto   | Teste em bancada / VLAN dedicada             | Daniel   | Aberto  |
| R3 | Dados inconsistentes dos sensores       |  Média|  Médio  | Validação e filtros no ingest (API)          | Milk     | Aberto  |
| R4 | Falha de autenticação no dashboard      |  Baixa|  Alto   | Checagem de rotas/proxy e tokens             | Rodrigo  | Aberto  |
| R5 | Consumo acima do esperado               |  Média|  Médio  | Ajuste de horários/luminosidade              | Vitória  | Aberto  |
| R6 | Baixa adesão dos usuários               |  Média|  Médio  | Treinamento + campanha de comunicação        | Lorena   | Aberto  |
| R7 | Falta de links públicos do BI           |  Média|  Médio  | Plano B: screenshots / exportar PDF          | Duda     | Aberto  |
| R8 | Escopo crescendo (scope creep)          |  Média|  Alto   | Change log e aprovação formal                | Jana     | Aberto  |
| R9 | Falta de evidências para avaliação      |  Média|  Médio  | Checklist de prints e docs                   | Josias   | Aberto  |
| R10| Deploy quebrado/Vercel                  |  Baixa|  Alto   | Logs de build e rollback                     | Daniel   | Aberto  |
