# Semana 8 — Checkpoint 4: Qualidade e Estabilização

**Período:** 23/11/2026 – 30/11/2026 (Checkpoint 4 em 29/11; correções do feed e da ingestão mescladas em 30/11)

## Objetivo da Sprint

Entregar o **Checkpoint 4**: corrigir os defeitos que impediam as jornadas de funcionar em produção, fechar os critérios *Must* abertos, colocar a varredura de segurança como bloqueio no CI e alinhar a documentação de produto ao MVP pronto.

---

## Entregas

Caixas marcadas têm PR mesclado na `main`.

**Produto e documentação**

- [x] Página inicial reescrita com os cartões da equipe; README com links, equipe e stack publicada — [#108](https://github.com/LicitaRad4r/documentation/pull/108)
- [x] Documentação de produto alinhada ao MVP e ao Plano Custo Zero: visão, impacto, viabilidade, personas, escopo, jornadas, requisitos funcionais e não funcionais, score e filtros — [#110](https://github.com/LicitaRad4r/documentation/pull/110)
- [x] Revisões do backlog R5 e R6; histórias atualizadas com os critérios comprovados
- [ ] Prints FinOps do Render, do GitHub Actions e do UptimeRobot

**Backend**

- [x] Rota `GET /v1/editais/{editalId}`, com testes e OpenAPI; o detalhe do edital volta a abrir em produção — [#53](https://github.com/LicitaRad4r/LicitaRadar/pull/53)
- [x] Feed recalculado ao salvar o perfil (US08, BUG-009), na API e no modo *mock* — [#55](https://github.com/LicitaRad4r/LicitaRadar/pull/55)
- [x] `POST /v1/certidoes` com envio do arquivo, guardado no Supabase Storage; a certidão nova passa a funcionar em produção e o arquivo não se perde quando o Render reinicia — [#58](https://github.com/LicitaRad4r/LicitaRadar/pull/58)
- [x] Feed sem editais com prazo encerrado, com testes de relógio controlado — [#56](https://github.com/LicitaRad4r/LicitaRadar/pull/56)
- [x] Ingestão por perfil implementada e deixada desligada; a ingestão segue nacional para que uma empresa nova, ou uma UF nova no perfil, já encontre editais na base — [#57](https://github.com/LicitaRad4r/LicitaRadar/pull/57)

**Qualidade e DevOps**

- [x] `npm audit` (nível alto) no cliente e no servidor e Trivy na imagem da API, barrando vulnerabilidade alta ou crítica antes do *merge* — [#51](https://github.com/LicitaRad4r/LicitaRadar/pull/51)
- [ ] Deploy da API no Render condicionado ao CI verde (`autoDeployTrigger: checksPass`)
- [ ] Cobertura e JUnit gerados no CI e publicados em `/docs/testes`
- [ ] Lighthouse ≥ 90
- [ ] Runbook e ensaio de rollback; exportação manual do Firestore

---

## Checkpoint 4 — situação em 30/11

| Critério do Gate 4 | Situação |
|---|---|
| Pipeline bloqueante | Parcial: lint, build, testes e varredura (gitleaks, `npm audit`, Trivy) barram o *merge*, e o front só publica depois do CI verde; o deploy da API no Render ainda não espera o CI |
| Testes (unitário, contrato, integração, autorização, carga, *smoke*) | Feitos: 285 casos no servidor e 103 no cliente; k6 para carga; *smoke* depois de cada deploy |
| JUnit e cobertura em `/docs/testes` | Pendente |
| Cobertura (domínio ≥ 80%, global ≥ 60%) | Pendente de medição no CI |
| Zero vulnerabilidades altas ou críticas | Feito (#49, #51) |
| Autorização em 100% das rotas | Testes existem; falta a tabela rota × teste |
| Lighthouse ≥ 90 | Pendente |
| p95 (leitura ≤ 800 ms, escrita ≤ 1,5 s) | Feito na Semana 6: 46 ms e 37 ms no k6 |
| Rollback ensaiado e exportação do Firestore | Pendente |
| Nenhum *bug* crítico aberto | Os defeitos que quebravam o detalhe do edital (#53), a certidão nova (#58) e o recálculo do feed (#55) foram corrigidos |
| FinOps | US$ 0, todos os serviços em planos gratuitos |

**Números:** 6 PRs mesclados no código e 2 na documentação.

**Contribuições:** Luís (#53, #56, #57, #58) · Júlia Neiva (#55, revisão e merge da #110) · Giovanni (#51) · Maria Júlia (#108, #110, revisão e aprovação dos PRs) · João e Kauan (sem PR mesclado nesta semana).

---

## Débitos para a Semana 9 (Demo Day)

| Item | Dono | Impacto |
|---|---|---|
| Deploy da API condicionado ao CI verde | DevOps | Alto |
| Cobertura, JUnit e Lighthouse publicados; relatório de testes do CP4 | QA | Alto |
| Tabela de autorização rota × teste | QA | Alto |
| Runbook e ensaio de rollback; exportação do Firestore | DevOps / Tech Lead | Alto |
| Roteiro do Demo Day com a métrica de relevância dos 10 primeiros para 2 perfis | PO | Alto |
| Revisões do backlog R5 e R6; histórias atualizadas | PO | Médio |
| ADRs atualizados (Supabase Storage, status "Aceito") e OpenAPI 0.3.0 no site | Tech Lead | Médio |
| Como rodar localmente atualizado (`.env`, seed, `/healthz` e `/readyz`) | DevOps | Médio |
| Prints FinOps (Render, Actions, UptimeRobot, Supabase) | PO / DevOps | Médio |