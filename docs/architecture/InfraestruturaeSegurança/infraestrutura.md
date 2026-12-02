# Infraestrutura

## Ambiente Local (Docker Compose)

O único caminho suportado para desenvolver é `docker compose up --build`, na raiz do repositório de código ([como rodar](../../gestao_metodologia/como-rodar.md)). Ele sobe três serviços:

```mermaid
flowchart LR
    DEV["Navegador<br/>localhost:5173"] --> WEB
    subgraph COMPOSE["docker compose"]
        WEB["web<br/>Vite (dev)"] --> API["api<br/>Fastify via tsx watch<br/>:3333"]
        API --> FIREBASE
        WEB --> FIREBASE
        FIREBASE["firebase<br/>Emulator Suite<br/>Auth :9099, Firestore :8080, UI :4000"]
    end
    VOL[("volume firebase-data")] --- FIREBASE
```

| Serviço | Base | Portas | Detalhes |
| :--- | :--- | :--- | :--- |
| `firebase` | Node 22 + Java 21 + `firebase-tools` 15 | 4000, 8080, 9099, 9150 | emuladores de Auth e Firestore com as regras `deny-all`; importa e exporta o estado no volume `firebase-data` |
| `api` | Node 22 | `API_PORT` (3333) | código montado como volume, `npm run dev` (`tsx watch`); só inicia com o emulador saudável |
| `web` | Node 22 | `WEB_PORT` (5173) | código montado como volume, `npm run dev` (Vite) |

`docker compose down` preserva os dados dos emuladores; `docker compose down -v` zera tudo. As variáveis ficam no `.env`, criado a partir do `.env.example` (o projeto Firebase `demo-licitaradar` roda sem GCP real).

Os Dockerfiles de `server/` e `client/` são **de desenvolvimento** (`npm run dev`). A imagem de produção da API é a `server/Dockerfile.render`: *build* em duas etapas sobre `node:22-bookworm-slim`, executada como usuário `node` com `npm start`.

## CI/CD

Todo código entra na `main` por *pull request*. O caminho até a produção é este:

```mermaid
flowchart LR
    PR["Pull request"] --> CI["CI<br/>lint, build, testes,<br/>varredura de segurança"]
    CI --> PREV["Preview do Hosting<br/>canal pr-N, 7 dias"]
    CI --> REV["Revisão e aprovação"]
    REV --> MERGE["Merge na main"]
    MERGE --> CI2["CI na main"]
    CI2 -- "verde" --> DEP["Deploy<br/>Hosting + regras e<br/>índices do Firestore"]
    MERGE --> RENDER["Render publica a API<br/>a partir da main"]
    DEP --> SMOKE["Smoke test<br/>front e API publicados"]
```

### Integração contínua

Workflow `.github/workflows/ci.yml`, em todo *pull request* e em *push* na `main`. Os *jobs* rodam em paralelo, e qualquer falha deixa o PR vermelho e impede o *merge*.

| Job | O que executa |
| :--- | :--- |
| `gitleaks` | varredura de segredos em todo o histórico |
| `client` | `npm ci`, `npm audit` (nível alto, dependências de produção), lint, build e testes unitários |
| `playwright` | testes das telas no Chromium contra a API simulada |
| `firestore-rules` | testes de integração contra o emulador, incluindo o `deny-all` das regras |
| `server` | `npm ci`, `npm audit` (nível alto), lint, build e testes unitários |
| `compose` | `docker compose config --quiet` com o `.env.example` |
| `imagem` | *build* da imagem de produção da API e varredura com Trivy (vulnerabilidades altas e críticas) |

O repositório também define `CODEOWNERS` por área (frontend, backend, testes, infra) e um template de *pull request*.

### Deploy

| Workflow | Quando | O que faz |
| :--- | :--- | :--- |
| `hosting-preview.yml` | CI verde em um PR | publica o front num canal de *preview* do Firebase Hosting (`pr-N`, expira em 7 dias) |
| `deploy.yml` | CI verde na `main` | publica o front no Firebase Hosting e as regras e os índices do Firestore, com contas de serviço separadas para cada um |
| Render (`render.yaml`) | *push* na `main` | reconstrói a imagem da API e publica; o Render confere o `/healthz` antes de trocar a versão |
| `smoke-test.yml` | fim do `Deploy` (ou à mão) | testa o front e a API publicados, esperando o Render acordar |

O deploy da API no Render ainda não espera o CI: ele começa assim que o *merge* chega na `main`.

## Ingestão Agendada

`.github/workflows/ingestao-pncp.yml` roda todo dia às 06:00 UTC (03:00 em Brasília) e pode ser disparado à mão (`workflow_dispatch`). Ele chama `POST {API_BASE_URL}/jobs/ingestao-pncp` com o `INGEST_JOB_TOKEN`; só executa se a variável do repositório `ENABLE_PNCP_INGEST` for `true` e exige os *secrets* `API_BASE_URL` e `INGEST_JOB_TOKEN`. Se falhar, abre uma *issue* com o rótulo `ingestao-pncp` atribuída aos responsáveis, e o GitHub avisa por e-mail. O fluxo da ingestão está em [Backend](../backend.md#ingestao-do-pncp).

## Documentação

O repositório `documentation` publica o site no GitHub Pages (`deploy-pages.yml`: `mkdocs build --strict` e depois o deploy). Como o *build* é estrito, qualquer link ou entrada de menu quebrada impede a publicação.

## Produção

```mermaid
flowchart LR
    U["Usuário"] --> HOST["Firebase Hosting<br/>(SPA estática)"]
    U -- "REST + ID token" --> RENDER["Render Free<br/>(API em contêiner)"]
    RENDER --> FS[("Firestore<br/>(Spark)")]
    RENDER --> AUTH["Firebase Auth"]
    RENDER --> SUPA[("Supabase Storage<br/>certidões")]
    UP["UptimeRobot"] -. "GET /readyz a cada 5 min" .-> RENDER
    GHA["GitHub Actions"] -- "deploy após CI verde" --> HOST
    GHA -- "agenda diária" --> RENDER
```

| Peça | Serviço | Plano |
| :--- | :--- | :--- |
| Frontend | Firebase Hosting | Spark (gratuito) |
| API | Render, serviço `licitaradar-api` | Free |
| Dados e identidade | Firestore e Firebase Auth | Spark |
| Arquivos das certidões | Supabase Storage, *bucket* privado | Free |
| CI/CD e agenda | GitHub Actions | gratuito |
| Monitoramento | UptimeRobot | Free |

- A API no Render Free **dorme após 15 minutos** sem requisições e leva cerca de 1 minuto para voltar. O frontend mostra o estado de carregamento enquanto isso, e o *smoke test* e a ingestão esperam a API acordar.
- **Segredos:** ficam nos *secrets* do GitHub Actions (CI e deploy) e nas variáveis do Render (execução), nunca no repositório. A conta de serviço do Admin SDK que a API usa é diferente das contas de deploy do Hosting e do Firestore.
- **Monitoramento e alertas:** o UptimeRobot consulta o `/readyz` a cada 5 minutos e manda e-mail quando a API cai. A falha da ingestão abre uma *issue*. O p95 é medido com o teste de carga local `k6/carga.js`. Os detalhes e as evidências estão em [`docs/operacao`](https://github.com/LicitaRad4r/LicitaRadar/tree/main/docs/operacao) do repositório de código.
- **Logs:** a API escreve logs JSON, que aparecem no painel do Render. O formato está em [Logs de Segurança](logs-seguranca.md).

## Variáveis de Ambiente da API

| Variável | Para quê | Padrão |
| :--- | :--- | :--- |
| `PORT` | porta da API | 3333 |
| `GCLOUD_PROJECT` | id do projeto Firebase | `demo-licitaradar` |
| `FIRESTORE_EMULATOR_HOST`, `FIREBASE_AUTH_EMULATOR_HOST` | apontam o Admin SDK para os emuladores (definidas no Compose) | não definidas |
| `FIREBASE_SERVICE_ACCOUNT_JSON` | JSON da conta de serviço fora do emulador; sem ela vale a credencial padrão do ambiente | não definida |
| `CORS_ORIGENS` | origens do frontend aceitas, separadas por vírgula | `http://localhost:5173` |
| `INGEST_JOB_TOKEN` | token da rota do job (use 32 ou mais caracteres aleatórios) | sem ele a rota recusa tudo |
| `INGEST_FONTE` | `pncp` ou `fixtures` | `pncp` |
| `INGEST_PERMITIR_FIXTURES` | permite fixtures fora do emulador | não definida |
| `INGEST_PERMITIR_ESCRITA_REAL` | permite o `npm run ingest` gravar fora do emulador | não definida |
| `PNCP_BASE_URL`, `PNCP_DIAS_A_FRENTE`, `PNCP_MAX_PAGINAS`, `PNCP_INTERVALO_MS` | ajustes do cliente do PNCP | API oficial, 30 dias, 3 páginas, 5000 ms |
| `INGEST_MAX_EDITAIS` | teto de editais gravados por execução da ingestão | 500 |
| `INGEST_BUSCA_POR_PERFIL` | `true` liga a busca por perfil; fora isso, a busca é nacional | não definida |
| `SUPABASE_URL`, `SUPABASE_SERVICE_KEY`, `SUPABASE_BUCKET` | armazenamento das certidões no Supabase Storage; a chave de serviço fica só no Render | não definidas (sem `SUPABASE_URL`, usa o disco) |
| `ARQUIVOS_DIR` | pasta dos arquivos de certidão quando não há Supabase | `./.arquivos` |

As variáveis do frontend estão em [Frontend](../frontend.md#variaveis-de-ambiente).

## Custo e Cotas

O projeto tem teto de custo de **US$ 0**: nenhum cartão cadastrado e nenhum upgrade para o plano Blaze. O acompanhamento é feito pelo consumo das cotas gratuitas, com prints dos painéis de cada serviço (ver [FinOps](../finops/README.md)). As cotas do Firestore estão em [Banco de Dados](../banco-de-dados.md#cotas-do-firestore-plano-spark).