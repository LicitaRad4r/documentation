# Autorização por rota: rota × teste

Prova de que **100% das rotas** da API têm teste de autorização (issue #89 do CP4). Cada célula aponta para o teste que a cobre. Os testes do servidor ficam em `server/tests/unit/`; os E2E contra a API real ficam em `client/tests-e2e/` (ver a [matriz de rastreabilidade](matriz-rastreabilidade.md#execuções-registradas) para as execuções).

Respostas esperadas: sem login ou com token inválido ou expirado → `401 NAO_AUTENTICADO`; token válido sem `empresaId` ou `role` → `403 EMPRESA_NAO_CONFIGURADA`; papel sem permissão ou dado de outra empresa → `403 ACESSO_NEGADO`. O formato do erro está em `server/openapi.yaml`.

Última verificação: 30/11/2026, `main` no commit `24e9598` mais as mudanças da issue #89.

## Como as colunas "sem token", "token inválido" e "sem empresa" ficam garantidas para todas as rotas

Três testes de `unit/seguranca.test.ts` **leem a lista de rotas registradas** na aplicação (`app.rotas`), montada com todas as dependências opcionais ligadas (detalhe do edital, kanban e job de ingestão), e chamam cada rota:

| Teste | O que exige em cada rota registrada |
| --- | --- |
| "100% das rotas (exceto /health, /healthz, /readyz e o preflight OPTIONS do CORS) exigem token" | sem token → `401`; as três rotas de saúde → `200` |
| CT-SEG-012 | token forjado e token expirado → `401 NAO_AUTENTICADO` |
| CT-SEG-013 | token válido sem empresa ou sem papel → `403 EMPRESA_NAO_CONFIGURADA` (menos `/perfil`, porque é por ele que a empresa nasce) |

Por isso, uma rota nova sem autenticação derruba esses testes. A rota `POST /jobs/ingestao-pncp` usa token próprio (`INGEST_JOB_TOKEN`), então não entra em CT-SEG-012 e CT-SEG-013 e tem teste à parte.

As colunas "papel errado" e "outra empresa" dependem da regra de cada rota e por isso têm teste nomeado.

## Tabela

Todas as rotas existem também sem o prefixo `/v1` (alias mantido por compatibilidade); o gancho de autenticação é o mesmo.

| Rota | Sem token (401) | Token inválido ou expirado (401) | Sem empresa/papel (403) | Papel errado (403) | Outra empresa (403) |
| --- | --- | --- | --- | --- | --- |
| `GET /health`, `/healthz`, `/readyz` | públicas por desenho: `unit/seguranca.test.ts` (200 sem token); `unit/prontidao.test.ts`; E2E-11 | n/a | n/a | n/a | n/a |
| `GET /v1/perfil` | `unit/seguranca.test.ts` (todas as rotas; CT-SEG-001); `unit/perfil.test.ts` | CT-SEG-012 | n/a: devolve o perfil vazio, com `empresaId` nulo (`unit/perfil.test.ts`) | n/a (qualquer papel) | `orgId` de outra empresa: CT-SEG-009 |
| `PUT /v1/perfil` | idem; CT-SEG-001 com corpo inválido | CT-SEG-012 | n/a: é o que cria a empresa e devolve `201` (`unit/seguranca.test.ts`, `unit/perfil.test.ts`) | n/a (qualquer papel; o primeiro vira decisor) | `empresaId` de outra empresa no corpo: CT-SEG-009 |
| `GET /v1/feed` | idem | CT-SEG-002, CT-SEG-003, CT-SEG-012 | CT-SEG-004, CT-SEG-013 | n/a (qualquer papel): `unit/feed.test.ts` | `empresaId` forjado: CT-SEG-009; o feed de cada empresa é o seu: CT-FEED-003, E2E-03 |
| `GET /v1/editais/{editalId}` (#81) | idem; `unit/edital-detalhe.test.ts` ("sem token: 401, e nenhum documento é lido") | CT-SEG-012 | CT-SEG-013; `unit/edital-detalhe.test.ts` ("token de quem ainda não configurou a empresa") | n/a (qualquer papel) | `unit/edital-detalhe.test.ts` ("o score de outra empresa nunca aparece" e "sem vazar o de outra empresa") |
| `GET /v1/certidoes` | idem | CT-SEG-002, CT-SEG-012 | CT-SEG-004, CT-SEG-013 | analista: CT-SEG-005; E2E-02 | isolamento das listas: E2E-03 |
| `POST /v1/certidoes` (#83) | idem; `unit/certidoes-nova.test.ts` ("sem token → 401") | CT-SEG-012 | CT-SEG-013; `unit/certidoes-nova.test.ts` ("sem empresa → 403") | analista: `unit/certidoes-nova.test.ts` ("analista → 403 ACESSO_NEGADO"; nada é gravado) | `empresaId` ou `orgId` de outra empresa no formulário: `unit/certidoes-nova.test.ts`; "o decisor da empresa B não vê nem abre a certidão que a A enviou" |
| `GET /v1/certidoes/{id}` | idem | CT-SEG-012 | CT-SEG-013 | analista: CT-SEG-005 (`unit/seguranca.test.ts`, caso de `GET /certidoes/{id}`) | decisor da B: CT-SEG-007 |
| `PUT /v1/certidoes/{id}/renovacao` | idem; CT-SEG-001 com corpo inválido | CT-SEG-012 | CT-SEG-013 | analista: CT-SEG-006 (nada é gravado) | decisor da B: CT-SEG-008 (a certidão da B fica inalterada) |
| `POST /v1/acompanhamentos` | idem; `unit/acompanhamentos.test.ts` ("401 sem token ou com token inválido, em todas as rotas"); KAN-SEG-01 | CT-SEG-012; KAN-SEG-01 | CT-SEG-013; `unit/acompanhamentos.test.ts` ("403 EMPRESA_NAO_CONFIGURADA ... em todas as rotas") | n/a: analista e decisor usam o kanban (`unit/acompanhamentos.test.ts`; KAN-SEG-02) | `empresaId` forjado no corpo: `unit/acompanhamentos.test.ts`; KAN-SEG-06 |
| `GET /v1/acompanhamentos` | idem | CT-SEG-012; KAN-SEG-01 | CT-SEG-013 | n/a | só os da própria empresa; `empresaId` forjado na query → 403: `unit/acompanhamentos.test.ts`; KAN-SEG-04 e KAN-SEG-06 |
| `PATCH /v1/acompanhamentos/{id}` | idem | CT-SEG-012; KAN-SEG-01 | CT-SEG-013 | n/a | registro de outra empresa → 403, sem alterar nem revelar: `unit/acompanhamentos.test.ts`; KAN-SEG-05 |
| `DELETE /v1/acompanhamentos/{id}` | idem | CT-SEG-012; KAN-SEG-01 | CT-SEG-013 | n/a | idem |
| `POST /jobs/ingestao-pncp` | `unit/ingestao.test.ts` ("sem token, com token errado, esquema errado ou token de usuário do Firebase: 401 e nada executa"); E2E-12; KAN-SEG-08 | token de usuário do Firebase: os mesmos testes; "o token do job não abre as rotas de negócio" | n/a: só vale o `INGEST_JOB_TOKEN`; sem ele configurado, nenhum valor passa (`unit/ingestao.test.ts`) | n/a | n/a |
| Preflight `OPTIONS *` (CORS) | responde antes da autenticação, sem dados: `unit/cors.test.ts` | n/a | n/a | n/a | n/a |

## Fora do servidor

- **Firestore:** o acesso direto pelo cliente é negado por regra (deny-all). Testes `integration/firestore-deny.all.test.ts` (CT-SEG-010), rodados no emulador pelo job `firestore rules` do CI.
- **Menu e URL no cliente:** a analista não vê "Certidões" e recebe "Acesso negado" pela URL: `client/src/features/acesso/acesso.test.tsx` e E2E-08.
- **API publicada (Render):** o grupo `@seguranca` de `api-real.spec.ts` e `api-real-kanban.spec.ts` roda contra a API real; o resultado de 16/11/2026 (13 de 13) está na matriz. O job `autorizacao` do workflow `Smoke test` repete esse grupo depois de cada deploy, fora do check obrigatório.

## Limitações

- O "token expirado" dos testes é um erro `auth/id-token-expired` simulado no verificador, e no E2E é um JWT vencido montado à mão. Nenhum teste usa um token vencido real do Firebase.
- A tabela vale para as rotas registradas hoje. O teste `contract/openapi-rotas.test.ts` (issue #91) garante que toda operação do `openapi.yaml` tem rota; e os três testes acima garantem a autenticação de toda rota registrada. Uma rota nova só precisa de teste nomeado para "papel errado" e "outra empresa" quando a regra dela for diferente.
