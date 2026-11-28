# LicitaRadar — Documentação

Plataforma de triagem de editais públicos do PNCP para pequenas e médias empresas: feed de oportunidades ranqueado pelo perfil da empresa, acompanhamento dos editais até o resultado e gestão das certidões.

Projeto de extensão da UnB (FCTE), AI Lab Makers, ciclo B2B (04/10 a 05/12/2026).
**Professores:** Nilton Correia e Fabrício Ataides

| | Link |
| --- | --- |
| Site da documentação | https://licitarad4r.github.io/documentation/ |
| Repositório de código | https://github.com/LicitaRad4r/LicitaRadar |
| Produto no ar (front) | https://licitaradar-13047.web.app |
| API no ar (saúde) | https://licitaradar-y2gp.onrender.com/healthz |

---

## Equipe

| Papel | Pessoa | GitHub |
| --- | --- | --- |
| Product Owner | Maria Júlia Sena | [@mariajulia-senaa](https://github.com/mariajulia-senaa) |
| Tech Lead | Júlia Neiva Lima | [@lianeiv](https://github.com/lianeiv) |
| Back-End | Luis Felipe | [@LuisFelipe311](https://github.com/LuisFelipe311) |
| Front-End | João Paulo Nunes | [@jpnunes2210](https://github.com/jpnunes2210) |
| QA | Kauan Tarchetti | [@kauantarchetti](https://github.com/kauantarchetti) |
| DevOps | Giovanni Dornelas | [@GGdornelas](https://github.com/GGdornelas) |

## Stack

| Camada | Tecnologia |
| --- | --- |
| Front-End | React 19 + Vite 8 + TypeScript + Tailwind CSS 4 (componentes shadcn/Base UI), TanStack Query, React Router, React Hook Form + Zod. Publicado no Firebase Hosting |
| Back-End | Node.js 22 + TypeScript + Fastify 5 + Zod, Firebase Admin SDK. Publicado no Render (plano free) |
| Contrato da API | OpenAPI 3.1 (`server/openapi.yaml`); o front gera os tipos com `openapi-typescript` e chama a API com `openapi-fetch` |
| Auth e dados | Firebase Auth + Firestore (plano Spark) |
| Testes | Vitest + Testing Library (unitário, componente, contrato), regras do Firestore no emulador, Playwright (E2E), k6 (carga local) |
| Ambiente local | Docker Compose com os emuladores do Firebase; MSW para o modo de API simulada |
| CI/CD | GitHub Actions: CI nos PRs, deploy só depois do CI verde na `main`, smoke test depois do deploy |
| Monitoramento | UptimeRobot no `/readyz` |

---

## O que tem neste repositório

O conteúdo fica em `docs/` e vira o site pelo MkDocs Material. O menu do site é definido no `nav` do [`mkdocs.yml`](mkdocs.yml).

| Pasta | Seção do site | O que tem |
| --- | --- | --- |
| `docs/requirements/produto/` | Produto | Visão, personas, escopo do MVP, jornadas, requisitos funcionais e não funcionais, regras de score e filtros |
| `docs/architecture/` | Arquitetura | Arquitetura geral, ADRs, back-end, front-end, banco de dados, infraestrutura e logs de segurança |
| `docs/architecture/finops/` | FinOps | Visão de custo zero e prints dos planos gratuitos (`evidencias/`) |
| `docs/backlog/` | Backlog | Histórias de usuário, MoSCoW, revisões do backlog e roteiro da demo |
| `docs/Testes/` | Qualidade e Testes | Estratégia, EP/BVA, matriz de rastreabilidade, relatórios por checkpoint e roteiros de teste |
| `docs/gestao_metodologia/` | Gestão e Metodologia | Cronograma, histórico semanal das sprints, DoR, DoD, equipe e como rodar |
| `docs/api/openapi.yaml` | — | Cópia do contrato da API. A versão que vale é a `server/openapi.yaml` do repositório de código |
