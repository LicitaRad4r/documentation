# Revisões do Backlog

O backlog é revisto toda semana. Esta página registra o que mudou de prioridade ou de critério, por quê, e onde a mudança está refletida. O estado atual está na [Matriz MoSCoW](MoSCoW.md) e nas [Histórias de Usuário](historias.md); o recorte do MVP, no [Escopo do MVP](../requirements/produto/negocio/visao/escopo.md).

## Linha do tempo

| Revisão | Sprint | Data | Em uma frase |
| :--- | :--- | :--- | :--- |
| R1 | Semana 3 | 22/10 | MoSCoW refeita sobre RF e histórias; fronteira do MVP definida |
| R2 | Semana 4 | 30–31/10 | Plano Custo Zero substitui o GCP pago |
| R3 | Semana 5 | 03–05/11 | MVP reduzido ao núcleo; US20 entra condicional; pendências do Gate 2 viram backlog |
| R4 | Semana 6 | 09/11 | US20 vira *Must* com critérios numéricos; escopo do CP3 fechado |
| R5 | Semana 7 | 22/11 | Fluxo de decisão sai do MVP (ADR-0012); funcionalidades congeladas; certidões vão para o Supabase |
| R6 | Semana 8 | 29–30/11 | Defeitos que quebravam critérios *Must* viram prioridade; histórias conferidas com o código |

---

### R1 — Semana 3 · 22/10/2026

**Contexto.** A MoSCoW de 17/10 era uma lista de funcionalidades sem ligação com os requisitos. O Gate 2 pedia rastreabilidade RF → história → teste.

**Decisões.**
- Entram como *Must*: acessos, autenticação e isolamento (US01–US06) e detalhe do edital (US12).
- Descem: filtros do feed (US10) para *Should*; notificações por e-mail/push e exportação CSV para *Could*.
- Fora do MVP (*Won't*): robôs de lances, envio de propostas, leitura de PDF com IA, outros portais além do PNCP.
- Deploy na nuvem deixa de ser *Won't* — o Cronograma o prevê no Gate 3.

**Evidência.** Commit [`0eeb12e`](https://github.com/LicitaRad4r/documentation/commit/0eeb12e); ordem de testes por risco em [`criterios-prioritarios.md`](../Testes/criterios-prioritarios.md).

---

### R2 — Semana 4 · 30 e 31/10/2026

**Contexto.** O voucher de US$ 50 do GCP acabou. O teto de custo do projeto passou a ser US$ 0.

**Decisões.**
- Plataforma: de Google Cloud / Cloud Run / PostgreSQL para Firebase Spark + Render Free (ADR-0001, em *Proposto* até a aprovação do tutor).
- Alertas de orçamento de 50/80/100% substituídos por prints dos planos gratuitos como evidência FinOps.
- Casos de teste renumerados para as histórias da R1.

**Evidência.** Commits [`9030217`](https://github.com/LicitaRad4r/documentation/commit/9030217) e [`e8567d7`](https://github.com/LicitaRad4r/documentation/commit/e8567d7).

---

### R3 — Semana 5 · 03 a 05/11/2026

**Contexto.** Quinto dia da Sprint 5 com itens do Gate 2 em atraso. O time precisava fechar o núcleo antes de qualquer deploy.

**Decisões.**
- Para *Could*: cadastro self-service (US01), recuperação de senha (US03), convites (US04, US05), fluxo de decisão (US13, US17–US19), contador de editais novos (US21).
- Para *Should*: detalhe do edital (US12).
- Entra "Acompanhar edital" (US20) como *Should* condicional — vira *Must* se estiver em PR até 15/11.
- As 13 pendências do Gate 2 (G2-01 a G2-13) passam a um backlog único, com dono, critério de aceite e prazo.

**Evidência.** Commits [`e3da7c1`](https://github.com/LicitaRad4r/documentation/commit/e3da7c1), [`be4dab2`](https://github.com/LicitaRad4r/documentation/commit/be4dab2) e [`df88c6d`](https://github.com/LicitaRad4r/documentation/commit/df88c6d).

---

### R4 — Semana 6 · 09/11/2026

**Contexto.** O Guia do Checkpoint 3 exige uma jornada nova da S5–S6 como *Must*, com critério de aceite numérico.

**Decisões.**
- US20 sobe para ***Must*** e passa a ser a Jornada 2 ("Acompanhamento até o resultado").
- Critérios da US20 ganham números: "Prazo próximo" de 0 a 3 dias corridos (Brasília); "Prazo encerrado" no fim da lista; p95 ≤ 800 ms na leitura e ≤ 1,5 s na escrita; uma etapa por vez, `422` em transição inválida; Resultado com "Venceu"/"Não venceu" e imutável; `401`, `403` e `404` definidos.
- Escopo do CP3 fechado: Jornadas 1 a 3 publicadas na nuvem, US20 como jornada nova e pendências do Gate 2 no [Escopo do MVP](../requirements/produto/negocio/visao/escopo.md).

**Evidência.** `MoSCoW.md`, `historias.md` (US20), `jornadas.md` (Jornada 2), `escopo.md`.

---

### R5 — Semana 7 · 22/11/2026

**Contexto.** O Checkpoint 3 foi entregue com débitos: a saída por inatividade (US02), o envio de certidão nova (US14) e a rota do detalhe do edital (US12). A aprovação do tutor para o Plano Custo Zero foi registrada em 18/11 (issue [#98](https://github.com/LicitaRad4r/documentation/issues/98)). Faltava fechar as decisões de escopo antes da data-limite de funcionalidades.

**Decisões.**
- Escopo fechado pelo ADR-0012 (Opção 1, voltar ao Caderno): o acompanhamento do edital (US20, Jornada 2) é o caminho do MVP. O fluxo de recomendação e aprovação (US13, US17 a US19, Jornada 5) fica fora do MVP, como visão.
- **Funcionalidades congeladas em 22/11.** Depois dessa data, o time só corrige, testa e estabiliza até o Demo Day (05/12).
- Os débitos do CP3 passam à frente de qualquer item novo: US02 (4 horas sem atividade), tela de envio da US14 e rota do detalhe da US12.
- Os arquivos das certidões (US14 e US15) vão para o Supabase Storage no plano gratuito (ADR-0014), porque o disco do Render não guarda arquivos entre reinícios.

**Evidência.** ADR-0012 e ADR-0014 em [Decisões Técnicas](../architecture/decisoes_tecnicas.md); PRs [#47](https://github.com/LicitaRad4r/LicitaRadar/pull/47) (US02), [#48](https://github.com/LicitaRad4r/LicitaRadar/pull/48) (tela da US14) e [#49](https://github.com/LicitaRad4r/LicitaRadar/pull/49) (vulnerabilidades do cliente) no repositório de código.

---

### R6 — Semana 8 · 29 e 30/11/2026

**Contexto.** Na preparação do Checkpoint 4, a conferência da documentação contra o código mostrou critérios *Must* que não funcionavam em produção: a certidão nova falhava, o detalhe do edital não abria, salvar o perfil não mudava o feed e o feed mostrava editais encerrados.

**Decisões.**
- Os defeitos que quebravam critérios *Must* passam à frente de tudo no Gate 4: detalhe do edital (US12), envio de certidão (US14), recálculo do feed ao salvar o perfil (US08) e feed sem editais encerrados (US09).
- A US09 ganha um critério: edital com prazo encerrado não aparece no feed; o que vence no dia ainda aparece.
- A ingestão segue **nacional**, para que uma empresa nova, ou uma UF nova no perfil, já encontre editais na base. A busca por perfil fica implementada e desligada.
- O critério de falha da US07 foi dividido: "nenhum edital apagado e falha registrada" está comprovado; a retomada de onde a coleta parou continua aberta e fica registrada como risco no [Escopo do MVP](../requirements/produto/negocio/visao/escopo.md).
- Os critérios das [Histórias de Usuário](historias.md) foram conferidos com os testes da `main`: US02, US11 e US14 passaram a comprovados, e o texto foi revisado para o português do Brasil.

**Evidência.** PRs [#53](https://github.com/LicitaRad4r/LicitaRadar/pull/53) (detalhe), [#55](https://github.com/LicitaRad4r/LicitaRadar/pull/55) (recálculo do perfil), [#56](https://github.com/LicitaRad4r/LicitaRadar/pull/56) (prazo no feed), [#57](https://github.com/LicitaRad4r/LicitaRadar/pull/57) (ingestão nacional) e [#58](https://github.com/LicitaRad4r/LicitaRadar/pull/58) (certidão nova e Supabase) no repositório de código; documentação de produto alinhada ao MVP no PR [#110](https://github.com/LicitaRad4r/documentation/pull/110).