# Viabilidade e Sucesso do MVP

## Análise de Viabilidade

A construção do LicitaRadar cabe no ciclo de desenvolvimento por quatro motivos:

*   **Viabilidade técnica:** o front é uma SPA em React, Vite e TypeScript, publicada no Firebase Hosting. A API usa Node.js, TypeScript, Fastify e Zod e roda em contêiner no Render. Os dados ficam no Firestore, e o login no Firebase Auth. Os editais vêm da API pública do PNCP, coletados uma vez por dia por um workflow agendado do GitHub Actions. Localmente, o Docker Compose sobe a API, o front e os emuladores do Firebase (Auth e Firestore), então o time desenvolve e testa sem depender da nuvem. As decisões estão nos [ADRs](../../../../architecture/decisoes_tecnicas.md).
*   **Viabilidade de prazo:** o ciclo de cerca de 2 meses é controlado pela [Matriz MoSCoW](../../../../backlog/MoSCoW.md) e pelo [Escopo do MVP](escopo.md). Só as jornadas essenciais entram, e a data-limite para funcionalidades novas foi 22/11/2026. Depois disso, o time só corrige, testa e estabiliza até o Demo Day (05/12/2026).
*   **Viabilidade financeira:** o projeto segue o **Plano Custo Zero** (ADR-0001 e ADR-0015). Todos os serviços estão em planos gratuitos, sem cartão cadastrado. Ao esgotar uma cota, o serviço para de responder até a renovação, em vez de gerar cobrança.
*   **Viabilidade de mercado:** PMEs fornecedoras do setor público precisam de uma triagem simples de editais. Enquanto a concorrência foca em volume ou em robôs de lance, o LicitaRadar ataca a perda de prazos e a inabilitação por certidão vencida.

---

## Gestão de Custos (FinOps)

O planejamento de custo do projeto é de **US$ 0**. A versão inicial (17/10/2026) usava US$ 50 em créditos do Google Cloud, com Cloud Run, Cloud SQL, Secret Manager, Cloud Scheduler e alertas de orçamento de 50/80/100%. O crédito acabou em 31/10/2026, e a stack passou para serviços gratuitos (ver [ADR-0015](../../../../architecture/decisoes_tecnicas.md)).

### Onde cada parte roda

| Parte | Serviço e plano | Custo |
| :--- | :--- | :--- |
| Front-end | Firebase Hosting, plano Spark | US$ 0 |
| Login | Firebase Auth, plano Spark | US$ 0 |
| Banco de dados | Firestore, plano Spark | US$ 0 |
| API | Render, plano Free (contêiner) | US$ 0 |
| CI/CD e ingestão diária do PNCP | GitHub Actions | US$ 0 |
| Segredos | GitHub Actions Secrets e variáveis de ambiente do Render | US$ 0 |
| Monitoramento | UptimeRobot, plano gratuito (`/readyz` a cada 5 minutos) | US$ 0 |
| Documentação | GitHub Pages | US$ 0 |
| Desenvolvimento local | Docker Compose e emuladores do Firebase | US$ 0 |

### Como o custo é controlado

Sem faturamento, não há alerta de orçamento. O controle é feito de três formas:

1.  **Nenhum cartão cadastrado e nenhum upgrade para o plano Blaze.** A regra vale para Firebase, Render, GitHub e qualquer outro fornecedor. Serviço novo só entra com ADR.
2.  **Acompanhamento semanal das cotas gratuitas**, com meta de usar menos de 60% de cada uma (ADR-0001):

    | Cota | Limite do plano gratuito |
    | :--- | :--- |
    | Leituras do Firestore | 50 mil por dia |
    | Escritas do Firestore | 20 mil por dia |
    | Exclusões do Firestore | 20 mil por dia |
    | Armazenamento do Firestore | 1 GiB |
    | Horas do Render | 750 por mês (um serviço ligado o mês todo usa quase tudo) |

3.  **Evidência por prints** de cada serviço no plano gratuito, sem forma de pagamento, em [FinOps › Evidências](../../../../architecture/finops/evidencias/README.md).

Testes pesados (carga com k6, seed grande) rodam só nos emuladores, nunca no Firestore de produção.

---

## Critérios de Sucesso do MVP

O MVP é considerado bem-sucedido se, na demonstração oficial (05/12/2026), cumprir:

1.  **Personalização:** dois perfis de empresa diferentes recebem feeds diferentes e coerentes com a configuração de cada um.
2.  **Precisão:** os dez primeiros resultados do feed de cada perfil são aderentes ao perfil, medidos no golden set (ver [Estratégia de Testes](../../../../Testes/estrategia_de_testes.md)).
3.  **Proatividade:** certidões vencidas ou perto de vencer aparecem com o selo correto (Vencida, Urgente ou Atenção) nos dados de demonstração.
4.  **Custo:** gasto de US$ 0 no ciclo, comprovado pelos prints dos planos gratuitos.
5.  **Qualidade:** metas técnicas do Checkpoint 4 atingidas: cobertura de testes de pelo menos 80% no domínio e 60% no geral, nenhuma vulnerabilidade crítica ou alta sem exceção registrada, autorização testada em 100% das rotas, Lighthouse de pelo menos 90, p95 de leitura de até 800 ms e de escrita de até 1,5 s.

---

## Conformidade com a LGPD

O LicitaRadar adota minimização e retenção curta dos dados pessoais:

*   **Quais dados guardamos:** só os necessários para operar as contas da empresa: nome, cargo e e-mail corporativo do Decisor e da Analista.
*   **Por que guardamos:** para login, controle de acesso por papel e alertas dentro da plataforma.
*   **Por quanto tempo:** enquanto a assinatura da empresa estiver ativa. Se a empresa cancelar, os dados dela e dos usuários são apagados em até 30 dias.