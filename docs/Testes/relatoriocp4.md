# Relatório de testes: Checkpoint 4 (qualidade e estabilização)

**Projeto:** LicitaRadar · **Responsáveis pela qualidade:** Maria Júlia Sena e Kauan Tarchetti · **Medição:** 30/11/2026 · **Código:** `main` no commit `24e9598` mais as mudanças das issues #89 a #91

> [!NOTE]
> Tudo o que está marcado ✅ foi executado e medido. As linhas com ⬜ dependem de issues de outras pessoas (#88 Lighthouse, #95 varredura de segurança, #96 rollback) ou de um run em produção que ainda não aconteceu; elas ficam abertas até a evidência existir, com data e commit. Nada aqui foi estimado.

**Neste documento:** [1. Resumo](#1-resumo) · [2. Como reproduzir](#2-como-reproduzir) · [3. Resultado por tipo de teste](#3-resultado-por-tipo-de-teste) · [4. Cobertura](#4-cobertura) · [5. Autorização](#5-autorização) · [6. Lighthouse](#6-lighthouse) · [7. Carga: p95 do k6](#7-carga-p95-do-k6) · [8. Varredura de segurança](#8-varredura-de-segurança) · [9. Rollback](#9-rollback) · [10. Rastreabilidade](#10-rastreabilidade)

## 1. Resumo

| Critério do CP4 | Situação | Evidência |
| --- | --- | --- |
| Testes automatizados verdes | ✅ Servidor 307 de 307; cliente 108 de 108 (30/11/2026) | [seção 3](#3-resultado-por-tipo-de-teste), [`cp4/`](cp4/README.md) |
| Cobertura global ≥ 60% e domínio ≥ 80%, exigida no CI | ✅ Servidor 84,3% de linhas, cliente 93,0%; o CI falha abaixo dos limites | [seção 4](#4-cobertura) |
| JUnit e cobertura publicados no CI e em `docs/Testes` | ✅ Artefatos por 30 dias e resumo no job summary; cópia de 30/11 em [`cp4/`](cp4/README.md). ⬜ Trocar pela cópia do run do CI depois do merge | [seção 4](#4-cobertura) |
| Autorização com 100% das rotas | ✅ Tabela completa, com `GET /v1/editais/{editalId}` e `POST /v1/certidoes` | [autorizacao-rotas.md](autorizacao-rotas.md) |
| Toda operação do OpenAPI tem rota | ✅ Teste `contract/openapi-rotas.test.ts` (issue #91) | [seção 3](#3-resultado-por-tipo-de-teste) |
| CT-CERT-008 implementado | ✅ Passa. Depende da decisão da PO sobre o texto "Todas as certidões estão em dia." | [matriz](matriz-rastreabilidade.md) |
| Smoke E2E depois do deploy | ⬜ Implementado (issue #90); falta o primeiro run verde e o vermelho de propósito em produção | [seção 3](#3-resultado-por-tipo-de-teste) |
| p95 do k6 dentro da meta | ✅ 16/11/2026; ⬜ repetir depois de mudanças no feed | [seção 7](#7-carga-p95-do-k6) |
| Lighthouse ≥ 90 | ⬜ Issue #88 | [seção 6](#6-lighthouse) |
| Varredura de segurança no CI, sem vulnerabilidade alta | ⬜ Issue #95 | [seção 8](#8-varredura-de-segurança) |
| Rollback ensaiado e comprovado | ⬜ Issue #96 | [seção 9](#9-rollback) |
| Nenhum requisito *Must* sem teste | ✅ [Requisitos Must × testes](matriz-rastreabilidade.md#requisitos-must-testes-cp4) | [seção 10](#10-rastreabilidade) |

## 2. Como reproduzir

```bash
# servidor: unitários e de contrato, cobertura com limites e reports/junit.xml
cd server && npm ci && npm run test:ci

# servidor: integração (precisa do emulador do Firestore; o CI roda no job "firestore rules")
cd server && npm run test:int

# cliente: componentes e lógica, cobertura com limites e reports/junit.xml
cd client && npm ci && npm run test:ci

# resumo em Markdown, o mesmo que o CI escreve no job summary
node scripts/resumo-testes.mjs server Servidor

# E2E contra a API real e autorização (veja o roteiro E2E)
cd client && npx playwright test -c playwright.api-real.config.ts

# smoke E2E em produção (somente leitura)
cd client
export WEB_URL=https://licitaradar-13047.web.app
export SMOKE_EMAIL=<conta de teste do seed>
export SMOKE_SENHA=<senha da conta de teste>
npx playwright test -c playwright.smoke.config.ts
```

Use Node 22 (a mesma versão do CI e da imagem de produção): no Node 24 o `FormData` do jsdom quebra o teste de renovação de certidão. Nunca guarde `SMOKE_SENHA`, `apiKey` ou tokens em arquivos do repositório; antes de commitar uma evidência, confira que `grep -nE "eyJ|AIza"` não acha nada.

## 3. Resultado por tipo de teste

| Tipo | Comando | Resultado | Data |
| --- | --- | --- | --- |
| Unitário e de contrato (servidor) | `npm run test:ci` em `server/` | ✅ 307 de 307 (21 arquivos). Inclui `contract/openapi-contract.test.ts` (formato das respostas) e `contract/openapi-rotas.test.ts` (toda operação do OpenAPI tem rota) | 30/11/2026 |
| Componentes e lógica (cliente) | `npm run test:ci` em `client/` | ✅ 108 de 108 (20 arquivos) | 30/11/2026 |
| Integração com emulador | `npm run test:int` em `server/` | ⬜ 27 testes (21 deny-all + 6 kanban). O CI roda no job `firestore rules` e publica `junit-int.xml`; copiar o do run de fechamento | |
| Autorização, API em memória | `unit/seguranca.test.ts` e os testes por rota | ✅ Inclui CT-SEG-012 e CT-SEG-013 sobre 100% das rotas registradas ([seção 5](#5-autorização)) | 30/11/2026 |
| Autorização na API publicada (Render) | `api-real*.spec.ts` com `--grep @seguranca` | ✅ 13 de 13 | 16/11/2026 |
| Falhas e timeouts | `server/tests/unit/ingestao.test.ts` (repetição em 503 e 429, modalidade que falha), `prontidao.test.ts` (503 do `/readyz`), `erros-log.test.ts`; cliente: `services/http.test.ts`, `lib/cache.test.ts`, `PaginaFeed.erro-filtros.test.tsx` (CT-FILT-008), `PaginaCertidoes.falha-envio.test.tsx` (CT-CERT-009) | ✅ Passam dentro das suítes acima | 30/11/2026 |
| E2E contra a API real (local) | `playwright.api-real.config.ts` | ✅ 12 de 12 (E2E-11 e 12 passam desde que as rotas entraram na `main`); não reexecutado em 30/11 | |
| Carga local (k6) | `CURTO=1 k6 run k6/carga.js` | ✅ [seção 7](#7-carga-p95-do-k6) | 16/11/2026 |
| Smoke E2E em produção | `playwright.smoke.config.ts` (workflow `Smoke test`) | ⬜ Primeiro run em produção. Critério de pronto: um run verde e um vermelho de propósito (senha errada), que manda o e-mail do GitHub; o smoke não escreve nada em produção | |

Casos do plano (CT) com teste que leva o ID: todos. O CT-FEED-005 e o CT-FEED-007 passaram a ter o ID no título (issue C15-QA). Detalhe por caso na [matriz de rastreabilidade](matriz-rastreabilidade.md).

## 4. Cobertura

Medida pelo `npm run test:ci` (v8) sobre todo o `src/**` do produto. O CI falha abaixo dos limites, publica `reports/` e `coverage/` como artefato por 30 dias e escreve o resumo no job summary do workflow.

| Pacote | Linhas | Instruções | Ramos | Funções | Limites que o CI exige |
| --- | ---: | ---: | ---: | ---: | --- |
| Servidor | 84,3% | 84,7% | 86,2% | 78,3% | global ≥ 60%; cada pasta de domínio ≥ 80% |
| Cliente | 93,0% | 91,1% | 85,8% | 89,3% | global ≥ 60%; `src/lib` e `src/features` ≥ 80% (linhas, instruções e funções) |

Domínio do servidor: cada pasta (`dominio`, `score`, `feed`, `certidoes`, `acompanhamento`, `ingestao`) fica acima de 94% de linhas. A pasta `src/infra` (adaptadores do Firestore) fica em 27% nos testes unitários e é exercitada sobretudo pelo `test:int`, no emulador, que não entra nesta medição. Ficam de fora da conta `src/seed`, `src/server.ts` e `src/ingestao/cli.ts`.

> [!IMPORTANT]
> A medição de 19/11 (98,8% das linhas no servidor) contava só os arquivos que os testes chegam a carregar. Os números desta tabela contam todo o `src/**`, e são eles que valem para o gate.

Prova de que o limite funciona: com `--coverage.thresholds.lines=99` o comando termina com código 1 e a mensagem `Coverage for lines (84.29%) does not meet global threshold (99%)`.

Cópia do resultado, com data e commit: [`cp4/README.md`](cp4/README.md), [`cp4/junit-servidor.xml`](cp4/junit-servidor.xml) e [`cp4/junit-cliente.xml`](cp4/junit-cliente.xml). ⬜ Depois do merge, trocar pelos arquivos do run verde do CI.

## 5. Autorização

Tabela rota × teste, com 100% das rotas e as cinco situações (sem token, token inválido, sem empresa, papel errado, outra empresa): [autorizacao-rotas.md](autorizacao-rotas.md). Três testes leem a lista de rotas registradas e exigem 401 (sem token, token forjado ou expirado) e 403 (sem empresa ou papel); uma rota nova sem autenticação derruba esses testes. Execução na API publicada em 16/11/2026: 13 de 13, detalhada na [matriz](matriz-rastreabilidade.md#execuções-registradas).

Limitação: o "token expirado" é simulado (erro `auth/id-token-expired` no teste e JWT vencido montado à mão no E2E), não um token real do Firebase.

## 6. Lighthouse

| Página | Performance | Acessibilidade | Boas práticas | SEO |
| --- | --- | --- | --- | --- |
| Login, feed, certidões e acompanhamento (mobile e desktop) | ⬜ | ⬜ | ⬜ | ⬜ |

⬜ Issue #88: meta de pelo menos 90 em cada categoria. Colar aqui a tabela com data, commit e link para os relatórios.

## 7. Carga: p95 do k6

| Item | Resultado | Evidência |
| --- | --- | --- |
| k6 contra o emulador (16/11/2026) | ✅ 792 requisições, 0% de falha; maior p95 de leitura 46,1 ms (meta 800 ms), de escrita 36,8 ms (meta 1500 ms) | `docs/operacao/k6-p95.md` (repositório de código) |
| k6 depois de mudanças no feed | ⬜ repetir e registrar | |

## 8. Varredura de segurança

| Item | Resultado |
| --- | --- |
| gitleaks no CI | ✅ job `gitleaks` em todo PR. Atenção: o relatório do k6 (`docs/operacao/k6-p95.json`) já teve um achado de JWT; confirmar que está resolvido antes do gate |
| `npm audit` (produção, nível alto) nos jobs `client` e `server` | ✅ no CI |
| Varredura da imagem (Trivy, CRITICAL e HIGH) | ✅ job `imagem (trivy)` no CI |
| Consolidação da varredura e exceções registradas (pacote, CVE, motivo, prazo) | ⬜ Issue #95 |

## 9. Rollback

| Item | Resultado |
| --- | --- |
| Runbook de rollback | ⬜ Issue #96 |
| Ensaio em produção, com prints e horários, e smoke depois do rollback | ⬜ Issue #96 |

## 10. Rastreabilidade

A [matriz de rastreabilidade](matriz-rastreabilidade.md) liga requisito, critério de aceite, caso de teste e resultado, com as colunas de teste e resultado preenchidas. A seção [Requisitos Must × testes](matriz-rastreabilidade.md#requisitos-must-testes-cp4) mostra que nenhum requisito *Must* ficou sem teste (US02, US06, US07, US08, US09, US11, US14, US15, US16 e US20).

Pendente para o time: conferir os critérios *Must* de `historias.md` que ainda estão com `[ ]` e já têm teste (US02, US07, US11 e US14, listados na matriz). A caixa só vale `[x]` com teste ligado na matriz e passando na `main`.
