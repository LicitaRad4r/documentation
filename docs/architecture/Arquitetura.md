# Arquitetura do Projeto

Descreve o que está **implementado e em produção** no repositório de código [`LicitaRad4r/LicitaRadar`](https://github.com/LicitaRad4r/LicitaRadar).

## Visão Geral

O LicitaRadar é um monorepo com o frontend (SPA em React) e o backend (API REST em Fastify) lado a lado. O backend é a única porta de acesso aos dados: os registros ficam no Firestore, os arquivos das certidões no Supabase Storage e a identidade no Firebase Auth. Uma rotina diária busca no PNCP os editais com proposta aberta e calcula o score de aderência de cada empresa.

Em produção, o frontend é servido pelo Firebase Hosting e a API roda em contêiner no Render. Tudo usa planos gratuitos.

```text
LicitaRadar/
├── client/                  # Frontend: React + Vite + TypeScript
│   ├── src/                 # features, services, components, lib, mocks, routes
│   ├── tests/               # Playwright: telas contra a API simulada
│   └── tests-e2e/           # Playwright: roteiro contra a API real
├── server/                  # Backend: Node.js + Fastify + Zod
│   ├── src/                 # módulos por funcionalidade + infra/ (adaptadores)
│   ├── tests/               # unit, contract, integration e fixtures do PNCP
│   ├── openapi.yaml         # contrato da API (fonte da verdade front × back)
│   └── Dockerfile.render    # imagem da API publicada no Render
├── infra/firebase/          # Dockerfile dos emuladores do Firebase
├── k6/                      # teste de carga (p95 de leitura e escrita)
├── scripts/                 # smoke test pós-deploy e publicação das regras do Firestore
├── .github/                 # CI, deploy, preview, ingestão agendada, smoke, CODEOWNERS, template de PR
├── docker-compose.yml       # sobe emuladores, API e frontend
├── render.yaml              # configuração do serviço da API no Render
├── firebase.json            # Hosting e emuladores
├── firestore.rules          # regras deny-all
├── firestore.indexes.json   # índices compostos do Firestore
├── .env.example             # variáveis do ambiente local
└── README.md
```

As funcionalidades seguem o mesmo recorte nos dois lados: `feed`, `editais` (detalhe), `acompanhamento`, `certidoes` e `perfil` em `client/src/features/`, e os módulos correspondentes em `server/src/`.

## Separação de Responsabilidades

```mermaid
flowchart TD
    classDef front fill:#e6f0ff,stroke:#0055cc,stroke-width:2px,color:#1a1a1a;
    classDef back fill:#e6ffe6,stroke:#008000,stroke-width:2px,color:#1a1a1a;
    classDef cloud fill:#f2e6ff,stroke:#6600cc,stroke-width:2px,color:#1a1a1a;
    classDef prod fill:#ffe9e0,stroke:#cc4a00,stroke-width:2px,color:#1a1a1a;
    classDef dev fill:#ffffe6,stroke:#b8a900,stroke-width:2px,color:#1a1a1a;
    classDef data fill:#f2f2f2,stroke:#666666,stroke-width:1px,stroke-dasharray: 5 5,color:#1a1a1a;

    P_HOST["Firebase Hosting<br/>serve o SPA"]:::prod
    P_RENDER["Render<br/>API em contêiner"]:::prod
    P_UPTIME["UptimeRobot<br/>consulta /readyz"]:::prod

    F_TELA["Telas<br/>features/"]:::front
    F_HOOK["Hooks<br/>TanStack Query"]:::front
    F_SVC["services/<br/>openapi-fetch"]:::front
    F_DTO[/"DTOs gerados<br/>do OpenAPI"/]:::data

    P_HOST -. "entrega" .-> F_TELA
    F_TELA -- "usa" --> F_HOOK
    F_HOOK -- "chama" --> F_SVC
    F_SVC -. "tipado por" .-> F_DTO

    B_ROTA["Rotas Fastify<br/>rotas.ts"]:::back
    B_AUTH["Hook de segurança<br/>auth.ts"]:::back
    B_ZOD[/"Schemas Zod<br/>validação de entrada"/]:::data
    B_SERV["Serviços e regras<br/>feed, score, acompanhamento,<br/>certidões, ingestão"]:::back
    B_REPO["Interfaces *Repo"]:::back
    B_INFRA["Adaptadores<br/>infra/"]:::back

    F_SVC -- "REST + Bearer token" --> B_AUTH
    P_RENDER -. "executa" .-> B_AUTH
    P_UPTIME -. "GET /readyz" .-> P_RENDER
    B_AUTH --> B_ROTA
    B_ROTA -. "valida" .-> B_ZOD
    B_ROTA -- "chama" --> B_SERV
    B_SERV -- "usa" --> B_REPO
    B_REPO -- "implementado por" --> B_INFRA

    C_AUTH["Firebase Auth"]:::cloud
    C_FS[("Firestore")]:::cloud
    C_SUPA[("Supabase Storage<br/>arquivos das certidões")]:::cloud
    C_PNCP["API do PNCP"]:::cloud
    C_GHA["GitHub Actions<br/>CI, deploy e agenda diária"]:::cloud

    B_AUTH -- "verifica o token" --> C_AUTH
    B_INFRA --> C_FS
    B_INFRA --> C_SUPA
    B_SERV -- "ingestão" --> C_PNCP
    C_GHA -. "POST /jobs/ingestao-pncp" .-> B_ROTA
    C_GHA -. "deploy após CI verde" .-> P_HOST

    D_EMU["Emuladores do Firebase<br/>(Docker Compose)"]:::dev
    D_SEED["seed e fixtures"]:::dev

    D_EMU -. "substitui Auth e Firestore" .-> C_FS
    D_SEED -- "popula" --> D_EMU
```

### Como ler o diagrama

| Cor | Camada | Responsabilidade |
| :--- | :--- | :--- |
| 🟠 **Laranja** | Produção | Firebase Hosting (frontend), Render (API) e UptimeRobot (monitoramento do `/readyz`) |
| 🔵 **Azul** | Frontend | Telas, hooks de dados, chamadas HTTP tipadas pelo contrato |
| 🟢 **Verde** | Backend | Autenticação, rotas, validação, regras de negócio e acesso a dados |
| 🟣 **Roxo** | Serviços externos | Firebase Auth, Firestore, Supabase Storage, API do PNCP e GitHub Actions |
| 🟡 **Amarelo** | Dev local | Emuladores do Firebase, *seed* e fixtures, tudo no Docker Compose |

## Fluxo de uma Requisição

Exemplo: o usuário abre o feed de editais (`GET /v1/feed`).

```text
1. A tela PaginaFeed usa o hook useFeed(filtros), que guarda o resultado em cache (30 s).
2. O hook chama services/feed.ts, que usa o cliente openapi-fetch tipado pelo contrato.
3. services/http.ts acrescenta o cabeçalho Authorization: Bearer <ID token do Firebase>.
4. No Fastify, o hook onRequest valida o token no Firebase Auth (inválido: 401).
5. O hook preHandler confere que qualquer empresaId na query é o do token (diferente: 403).
6. A rota valida a query com o schema Zod ConsultaFeed (inválida: 400 VALIDACAO).
7. montarFeed lê editais e scores da empresa no Firestore, descarta os de prazo encerrado, filtra, ordena e pagina.
8. A resposta JSON volta ao navegador e o EstadoDaConsulta mostra a lista (ou erro, ou vazio).
```

### Ambientes

- **Produção:** o frontend é publicado no Firebase Hosting depois que o CI passa na `main`, e cada PR ganha uma *preview*. A API é publicada no Render a partir da `main` (`render.yaml`) e um *smoke test* roda depois de cada deploy. O Render hiberna a API quando ela fica parada, então a primeira chamada depois de um tempo demora mais.
- **Desenvolvimento local, tudo em Docker Compose:** `cp .env.example .env` e `docker compose up --build` sobem os emuladores do Firebase, a API (porta 3333) e o frontend (porta 5173).
- **Dados locais:** `docker compose exec api npm run seed` cria empresas, usuários com *claims* e editais de exemplo. `npm run ingest -- --fonte=fixtures` carrega editais pelo caminho real da ingestão, sem internet.
- **Sem Docker (opcional):** só para lint, build e testes, com Node.js 22 ou mais novo. O caminho suportado pelo time é o Compose.

## Zod e DTOs

**Schemas Zod** são a porta de entrada do backend: descrevem e validam, em tempo de execução, tudo o que chega de fora (corpo do perfil, *query string* do feed, payload do PNCP) e ao mesmo tempo geram o tipo TypeScript correspondente. Explicação completa em [Backend: Validação com Zod](backend.md#validacao-com-zod).

**Entidades** são interfaces TypeScript do domínio (`Edital`, `RegistroScore`, `CertidaoRegistro`), usadas pelas regras de negócio e pelos repositórios, sem depender do Firebase. **DTOs do frontend** são os tipos gerados de `server/openapi.yaml` (`npm run gen:api`), que garantem que as telas falem o mesmo formato da API.

## Documentação por Camada

- [Frontend](frontend.md): estrutura do SPA, acesso à API, sessão e estados de tela
- [Backend](backend.md): rotas, validação com Zod, segurança, score e ingestão
- [Banco de Dados](banco-de-dados.md): coleções do Firestore, claims, arquivos e cotas
- [Infraestrutura](InfraestruturaeSegurança/infraestrutura.md): Compose, CI/CD, produção e variáveis de ambiente

As decisões por trás de cada escolha estão nos [ADRs](decisoes_tecnicas.md).