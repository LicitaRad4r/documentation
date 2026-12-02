# Semana 7 — Estabilização: débitos do CP3 e segurança do cliente

**Período:** 16/11/2026 – 23/11/2026

## Objetivo da Sprint

Começar o **Checkpoint 4** sem aumentar o escopo: fechar os critérios *Must* que ficaram abertos no CP3 (saída por inatividade da US02 e envio de certidão da US14), zerar as vulnerabilidades altas do cliente e revisar a documentação de testes com a rodada da URL pública.

---

## Entregas

Caixas marcadas têm PR mesclado na `main`.

**Produto e documentação**

- [x] Documentação do CP3 fechada e revisão do backlog do CP3 publicada em [Revisões do Backlog](../../backlog/revisoes-backlog.md) — [#76](https://github.com/LicitaRad4r/documentation/pull/76)
- [x] Revisão da documentação de testes: estratégia, critérios prioritários, EP/BVA, matriz de rastreabilidade, roteiro E2E e relatório CP2/CP3; nova página de [validação manual da API no Postman](../../Testes/testes-manuais.md) — [#77](https://github.com/LicitaRad4r/documentation/pull/77)
- [ ] Prints FinOps do Render, do GitHub Actions e do UptimeRobot (débito da Semana 6)
- [ ] Revisão do backlog R5

**Frontend**

- [x] Sessão encerrada depois de 4 horas sem atividade (US02) — [#47](https://github.com/LicitaRad4r/LicitaRadar/pull/47)
- [x] Tela de envio de certidão nova pelo Decisor (US14) — [#48](https://github.com/LicitaRad4r/LicitaRadar/pull/48)
- [x] Zero vulnerabilidades altas no cliente e fim dos avisos de lint e do Vite — [#49](https://github.com/LicitaRad4r/LicitaRadar/pull/49)

**Backend**

- [ ] `GET /v1/editais/{editalId}` (débito da Semana 6)
- [ ] `POST /v1/certidoes`: a tela da #48 chama a rota, mas ela ainda não existe no servidor
- [ ] Certidões fora do disco local do Render (ADR-0014)

**Qualidade e DevOps**

- [ ] Varredura de dependências e imagem bloqueando o *merge*
- [ ] Runbook de rollback

---

## Situação em 23/11

| Frente | Situação |
|---|---|
| US02 (4 horas sem atividade) | Feita no front (#47) |
| US14 (envio de certidão) | Tela pronta (#48); rota do servidor pendente, então o envio ainda falha em produção |
| Vulnerabilidades altas | Zeradas no cliente (#49); varredura bloqueante no CI ainda não existe |
| Detalhe do edital (US12) | Tela pronta desde a Semana 6; rota do servidor pendente |
| Documentação de testes | Revisada (#77) |
| FinOps | US$ 0 |

**Números:** 3 PRs mesclados no código e 2 na documentação.

**Contribuições:** João (#47, #48, #49) · Kauan (#77, revisão da documentação de testes e roteiro do Postman) · Maria Júlia (#76, revisão e aprovação dos PRs, backlog) · Júlia Neiva (revisão e merge da #48 e da #49).

---

## Débitos para a Semana 8

| Item | Dono | Impacto |
|---|---|---|
| `POST /v1/certidoes` e armazenamento fora do disco local | Back-End | Alto |
| `GET /v1/editais/{editalId}` | Back-End | Alto |
| Feed recalculado ao salvar o perfil (US08) | Back-End | Alto |
| Feed sem editais com prazo encerrado | Back-End | Médio |
| Varredura de dependências e imagem bloqueando o *merge* | DevOps | Médio |
| Prints FinOps; revisões do backlog R5 e R6 | PO | Médio |
| Runbook e ensaio de rollback; exportação do Firestore | DevOps / Tech Lead | Médio |
| Relatório de testes do CP4 (cobertura, JUnit, Lighthouse) | QA | Médio |