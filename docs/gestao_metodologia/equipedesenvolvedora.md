# Equipe e Comunicação

## Composição da equipe

A equipe tem seis pessoas, cada uma com um papel fixo. Os papéis são os mesmos dos cartões da [página inicial](../index.md#equipe).

| Papel | Responsável | Responsabilidades |
| :--- | :--- | :--- |
| **Product Owner (PO)** | Maria Júlia Sena ([@mariajulia-senaa](https://github.com/mariajulia-senaa)) | Define e escreve todo o produto. Monta e prioriza o *backlog* (histórias, critérios de aceite e matriz MoSCoW) e representa o usuário (Decisor e Analista) nas decisões. Aprova os *Pull Requests* antes da entrada na `main`, conferindo se a entrega atende aos critérios de aceite. |
| **Tech Lead** | Júlia Neiva Lima ([@lianeiv](https://github.com/lianeiv)) | Conduz as decisões de arquitetura (ADRs), a modelagem do Firestore (coleções e índices) e a revisão técnica dos *Pull Requests*. Apoia o front-end e o back-end quando há bloqueio. |
| **Back-End** | Luis Felipe Albuquerque ([@LuisFelipe311](https://github.com/LuisFelipe311)) | Desenvolve a API em Fastify: rotas, regras de negócio (score de aderência, acompanhamento, certidões), ingestão do PNCP, autorização por empresa e papel, testes do servidor e o contrato OpenAPI. |
| **Front-End** | João Paulo Nunes ([@jpnunes2210](https://github.com/jpnunes2210)) | Desenvolve a aplicação React: telas de feed, busca, detalhe do edital, acompanhamento, certidões e perfil, a integração com a API, o modo *mock* (MSW) e os testes do cliente. |
| **QA** | Kauan Tarchetti ([@kauantarchetti](https://github.com/kauantarchetti)) | Define a estratégia de testes, os critérios prioritários e o EP/BVA, mantém a matriz de rastreabilidade, escreve testes de integração e autorização, executa o *smoke test* e consolida os relatórios de testes de cada checkpoint. |
| **DevOps** | Giovanni Dornelas ([@GGdornelas](https://github.com/GGdornelas)) | Mantém os *pipelines* do GitHub Actions (CI, deploy, *preview* do Hosting, ingestão agendada e *smoke test*), o deploy no Render e no Firebase Hosting, os *secrets*, o monitoramento (UptimeRobot, alertas, k6) e o acompanhamento das cotas gratuitas (FinOps). |

Os papéis definem quem responde por cada frente, mas não limitam quem pode contribuir: qualquer pessoa pode abrir um *Pull Request* em outra área, desde que passe pela revisão do responsável.

---

## Comunicação e interação

O processo é híbrido (ScrumXP). Os tutores do AI Lab Makers fazem o papel de cliente no ciclo B2B e validam as entregas nos checkpoints. No dia a dia, a PO representa o usuário nas decisões de priorização.

### Ferramentas

| Ferramenta | Uso |
| :--- | :--- |
| **WhatsApp** | Comunicação diária da equipe, resolução rápida de bloqueios e avisos de deploy. |
| **Google Meet** | Reuniões de planejamento e revisões das Sprints. |
| **GitHub (Projects, Issues e Pull Requests)** | Planejamento das sprints, quadro Kanban, *backlog* de histórias e revisão de código. |

### Organização 

* **Reunião semanal de alinhamento** (20 a 30 minutos): o que foi concluído, bloqueios, riscos e consumo das cotas gratuitas.
* **Revisões de checkpoint** (quinzenais): coincidem com as entregas do ciclo B2B, quando a equipe apresenta as jornadas prontas para validação.
* **Revisão e aprovação contínuas**: todo código passa por *Pull Request*, pelo CI e pela aprovação da PO e da TechLead antes de entrar na `main`.