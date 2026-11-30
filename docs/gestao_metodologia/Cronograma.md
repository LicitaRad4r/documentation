# Cronograma e Planejamento das Sprints

Este documento mostra o roteiro do ciclo B2B do LicitaRadar (04/10 a 05/12/2026), do primeiro *commit* ao Demo Day. O planejamento está dividido em 5 *checkpoints* oficiais (gates), distribuídos em 9 *sprints* semanais.

---

## Mapa do ciclo e checkpoints

### Checkpoint 1: Fundação (Sprints 1 e 2)
**Prazo:** fim da Semana 2 (18/10/2026) | **Objetivo:** validar problema, escopo, arquitetura e base técnica.

| Área | O que precisa estar pronto |
| :--- | :--- |
| **Produto e Negócio** | Visão do produto, Ishikawa, backlog MoSCoW, critérios mensuráveis, 2 entrevistas, métrica da demo e hipótese de defensibilidade. |
| **Arquitetura** | 4 ADRs, OpenAPI v0.1, repositório organizado, DoD, estratégia de testes e *stack* principal justificada. |
| **Ambiente** | Docker Compose com API, frontend e emuladores (Auth/Firestore), CI com lint e build, *seed* reprodutível. |
| **Segurança e Custos** | `.env.example` sem segredos, serviços em planos gratuitos sem cartão cadastrado e teste inicial de isolamento de *tenant*. |
| **Demonstração (Gate)** | Explicar quem tem o problema, qual é o MVP, como será construído e validado e como ele roda com custo zero. |

---

### Checkpoint 2: Núcleo Funcional (Sprints 3 e 4)
**Prazo:** fim da Semana 4 (01/11/2026) | **Objetivo:** validar o núcleo do produto funcionando localmente.

| Área | O que precisa estar pronto |
| :--- | :--- |
| **Funcionalidade** | 3 a 5 jornadas ponta a ponta (Triagem, Busca e filtros, Certidões); API integrada ao frontend; estados de carregamento, vazio, erro e sucesso; OpenAPI atualizado. |
| **Segurança** | Security Rules *deny-all*; testes sem token, com token inválido ou expirado, papel incorreto, *tenant* incorreto e acesso indevido. |
| **Qualidade** | EP/BVA v1; testes de contrato; testes dos critérios prioritários; matriz requisito → aceite → teste → resultado; relatório em `/docs`. |
| **FinOps** | Gasto US$ 0; listas paginadas; *queries* controladas para caber nas cotas gratuitas do Firestore; sem *listeners* grandes sem justificativa. |
| **Demonstração (Gate)** | Executar a jornada principal localmente, sem configuração manual escondida nem dependência instável. |

---

### Checkpoint 3: Nuvem e Integração (Sprints 5 e 6)
**Prazo:** fim da Semana 6 (15/11/2026) | **Objetivo:** validar que o sistema funciona publicado e observável.

| Área | O que precisa estar pronto |
| :--- | :--- |
| **Deploy** | Frontend no Firebase Hosting com *preview* em PR; API no Render; produção atualizada após *merge*. |
| **Operação** | `/healthz`, `/readyz`, logs JSON (request id, rota, status, latência), monitoramento do `/readyz` pelo UptimeRobot e alertas (5xx, p95 e falha de *job*). |
| **Infra segura** | Sem chaves permanentes no repositório; segredos guardados no GitHub Actions e nas variáveis de ambiente do Render; deploy rastreável até o *commit*. |
| **FinOps** | Gasto US$ 0; revisão de leituras e escritas; API hibernando quando parada; limites no *job* de ingestão. |
| **Demonstração (Gate)** | Um usuário externo acessa, faz login, executa a jornada e recebe a resposta correta sem depender de ambiente local. |

---

### Checkpoint 4: Qualidade e Estabilização (Sprints 7 e 8)
**Prazo:** fim da Semana 8 (29/11/2026) | **Objetivo:** parar de aumentar o escopo e tornar o MVP confiável.

| Área | O que precisa estar pronto |
| :--- | :--- |
| **Pipeline** | Trilhas paralelas; lint bloqueia build → build bloqueia testes → falha bloqueia deploy; varredura de segredos e dependências (`npm audit` e Trivy). |
| **Testes** | Unitários, contrato, integração, autorização, falhas e *timeouts*, carga local (k6), *smoke* E2E pós-deploy; JUnit e cobertura em `/docs/testes`. |
| **Metas globais** | Cobertura de domínio ≥ 80% e global ≥ 60%; zero vulnerabilidades críticas ou altas; autorização em 100% das rotas; Lighthouse ≥ 90; p95 de leitura ≤ 800 ms e de escrita ≤ 1,5 s. |
| **Operação e custo** | *Rollback* ensaiado; exportação manual do Firestore; plano de contingência para quando uma cota gratuita chegar perto do limite. |
| **Demonstração (Gate)** | Nenhum *bug* crítico aberto; pipeline bloqueante funcionando; *rollback* comprovado; dados de demonstração preparados. |

---

### Checkpoint Final: Demo Day (Sprint 9)
**Prazo:** Semana 9 (05/12/2026) | **Objetivo:** homologar, demonstrar e apresentar o produto.

| Área | O que precisa estar pronto |
| :--- | :--- |
| **Homologação** | Fluxo principal E2E sem travas; `/readyz` saudável; produção acessível sem dependência local; plano de contingência pronto. |
| **Roteiro** | Problema, hipótese de valor, jornada principal, critérios de sucesso, segurança, qualidade, custo e métrica de defensibilidade. |
| **Demo LicitaRadar** | Configuração do **perfil**, **feed** ordenado pelo score, **acompanhamento** de um edital até o resultado e **certidões** com aviso de vencimento. |
| **Evidências** | Links para produção, CI, relatórios de testes e cobertura, Lighthouse, cotas e *rollback*. |

---

## Acompanhamento semanal da equipe

Além dos gates quinzenais, a equipe faz uma reunião curta (20 a 30 minutos) toda semana para responder a estas perguntas:

| Pergunta | Evidência esperada / ação |
| :--- | :--- |
| **1. O que foi concluído?** | PR, *issue* fechada ou demonstração funcionando. |
| **2. O que está bloqueado?** | Registro do bloqueio, impacto no cronograma e responsável. |
| **3. Qual critério foi coberto?** | Caso de teste ligado ao requisito. |
| **4. Qual risco aumentou?** | Atualização no *backlog*, em um ADR ou acionamento do plano de mitigação. |
| **5. Como estão as cotas gratuitas?** | Consumo de Firebase, Render, Supabase e GitHub Actions e, se preciso, ação de contenção. |
| **6. O que será feito na próxima semana?** | Histórias repriorizadas e responsáveis definidos. |