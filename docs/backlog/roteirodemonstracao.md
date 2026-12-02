# Roteiro de Demonstração

Sequência de cada demo, na ordem em que é apresentada. Os usuários de teste estão no [Roteiro E2E](../Testes/roteiro-e2e-api-real.md). No site publicado os e-mails são os mesmos, mas a senha é a do seed de produção, que fica com o time e não vai para o repositório.

## Checkpoint 2 (05/11)

1. Subir do zero: clone limpo, `docker compose up --build` e seed, com o app abrindo ligado à API real.
2. Login por papel: Decisor e Analista da Empresa A; a Analista não vê "Certidões" e recebe "Acesso negado" ao forçar o endereço.
3. Jornada 1 (Triagem): ajuste do perfil da empresa (termos, UFs, faixa de valor) e feed ranqueado pelo score mudando em seguida.
4. Jornada 2 (Filtros): busca por "notebook", filtros de UF e modalidade com etiquetas removíveis, mantidos ao recarregar a página.
5. Jornada 3 (Certidões): renovação da CNDT com arquivo e nova data; recusa de arquivo de 6 MB; certidão saindo de "Precisam de atenção".
6. Isolamento: Empresa A tentando abrir registro da Empresa B recebe 403; acesso direto ao Firestore negado pelas regras deny-all.
7. Ingestão: execução da coleta do PNCP, novos editais no feed e segunda execução sem duplicar.
8. Qualidade: último PR verde no CI (testes do front e deny-all), matriz de rastreabilidade e relatório de testes em `docs`.

## Checkpoint 3 (15/11)

1. Pipeline de Deploy e Preview: abertura de um PR de teste para validar o canal de preview no Firebase Hosting, seguido de merge na `main` publicando o front no Hosting e a API no Render (auto-deploy), com smoke test automático.
2. Validação de Health Checks: verificação dos endpoints `/healthz` e `/readyz` na URL pública da API.
3. Jornada 1 (Triagem): login como Analista na URL de produção, feed ranqueado e filtros. A API não "dorme": o UptimeRobot a consulta a cada 5 minutos (ADR-0013), e o indicador "API no ar" no topo da tela confirma.
4. Jornada 2 (Acompanhamento — jornada nova, US20): "Acompanhar" um edital no feed, mover pelo quadro Interessado → Preparando → Enviado → Resultado com escolha de Venceu/Não venceu; selos "Prazo próximo" e "Prazo encerrado".
5. Jornada 3 (Certidões): login como Decisor, alerta de vencimento e renovação com upload.
6. Isolamento: login como Decisor da Empresa B com quadro e certidões próprios; Analista sem acesso a Certidões.
7. Alertas: issue aberta automaticamente na falha do job de ingestão (PR #39) e monitor do UptimeRobot em `/readyz` com e-mail de incidente (PR #45, prints em `docs/operacao/` do repositório de código).
8. Auditoria de Custos: prints em [FinOps › evidências](../architecture/finops/evidencias/README.md) (Firebase Spark, Render Free, GitHub Actions, UptimeRobot) com gasto acumulado de US$ 0, conforme a ADR-0001.

## Demo Day (05/12)

1. Problema e hipótese de valor: PMEs perdem tempo triando editais, perdem prazos e são inabilitadas por certidão vencida; o LicitaRadar junta feed ranqueado, acompanhamento e alerta de certidões numa ferramenta só.
2. Jornada 1 (Triagem): login como Decisor da Empresa A na URL de produção, ajuste do perfil e feed ranqueado mudando na hora (US08); filtros mantidos ao recarregar e editais com prazo encerrado fora do feed.
3. Jornada 2 (Acompanhamento): abertura do detalhe de um edital, "Acompanhar" e quadro Interessado → Preparando → Enviado → Resultado, com escolha de Venceu e selos de prazo (US12, US20).
4. Jornada 3 (Certidões): envio de certidão nova com validade, os quatro status (Em dia, Atenção, Urgente e Vencida) e renovação de uma certidão urgente (US14 a US16).
5. Segurança: Analista A sem "Certidões" e com "Acesso negado" ao forçar o endereço; Decisor B com quadro e certidões próprios; saída depois de 4 horas sem atividade e regras deny-all do Firestore.
6. Qualidade: histórias com critérios comprovados por teste, último PR verde no CI (lint, build, testes, Playwright, `npm audit` e Trivy), *smoke test* pós-deploy e p95 do k6 (46 ms na leitura e 37 ms na escrita).
7. Custo: US$ 0 com Firebase Spark, Render Free, Supabase Free, GitHub Actions e UptimeRobot, sem cartão, com os prints em [FinOps › evidências](../architecture/finops/evidencias/README.md).
8. Defensibilidade: precisão dos 10 primeiros editais do feed para a Empresa A e a Empresa B e hipótese de custo de mudança (perfil calibrado, histórico de acompanhamento e repositório de certidões).
9. Contingência: se a produção cair, ambiente local com `docker compose up --build` e seed (mesmas contas e dados); se o PNCP estiver fora, o feed mostra a última ingestão; vídeo gravado de reserva.