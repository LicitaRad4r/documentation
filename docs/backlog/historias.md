# Product Backlog — Histórias de Usuário (MVP)

Este documento traduz os Requisitos Funcionais do LicitaRadar em Histórias de Usuário granulares. Seguindo a abordagem ScrumXP, os épicos foram desdobrados em histórias menores e testáveis (formato BDD) para facilitar o planejamento das *Sprints* e a automação de testes.

!!! info "Como ler os critérios"
    - Cada critério tem um número ou um resultado exato, para que o QA consiga escrever o teste a partir da frase.
    - A caixa só é marcada `[x]` quando existe teste ligado ao critério na [Matriz de Rastreabilidade](../Testes/matriz-rastreabilidade.md) **e** o teste passa na `main`. Caixa vazia significa "ainda não comprovado", não "não feito".
    - Os papéis do sistema são **Decisor** e **Analista** (os mesmos `role` do token: `decisor` e `analista`).
    - Os valores e o status de cada critério foram conferidos com o código em 30/11/2026.
    - Histórias marcadas com **Após o MVP** estão fora do [Escopo do MVP](../requirements/produto/negocio/visao/escopo.md) e ficam como *Could have*.

---

## Épico 1: Gestão de Acessos e Hierarquia

### US01 - Cadastro da Empresa (Onboarding)
> **Como** Decisor, **eu quero** cadastrar minha empresa na plataforma, **para que** possa criar minha conta e iniciar o uso do sistema.

!!! note "Após o MVP"
    No MVP, empresas e usuários são criados por script de seed.

**Rastreabilidade:** RF01
**Critérios de Aceitação:**

- [ ] **Dado que** preencho CNPJ válido, Nome, E-mail corporativo e Senha, **quando** submeto o formulário, **então** o sistema cria meu usuário com `role = decisor` e uma `empresaId` nova.
- [ ] **Dado que** informo um CNPJ com dígito verificador inválido, **quando** submeto, **então** o cadastro é recusado com a mensagem "CNPJ inválido" e nenhum registro é criado.

### US02 - Login no Sistema
> **Como** Usuário, **eu quero** fazer login com e-mail e senha, **para que** consiga acessar minha área de trabalho segura.

**Rastreabilidade:** RF01
**Critérios de Aceitação:**

- [x] **Dado que** insiro credenciais incorretas, **quando** clico em Entrar, **então** o sistema exibe "E-mail ou senha incorretos.", sem indicar qual dos dois está errado.
- [x] **Dado que** fiz login com sucesso, **quando** fico 4 horas sem atividade, **então** sou redirecionado para a tela de login.
- [x] **Dado que** chamo a API sem token ou com token expirado, **quando** a requisição chega, **então** a resposta é `401`.

### US03 - Recuperação de Senha
> **Como** Usuário, **eu quero** solicitar a recuperação da minha senha, **para que** possa voltar a acessar a conta caso a esqueça.

!!! note "Após o MVP"
    No MVP, usa a recuperação de senha padrão do Firebase Auth.

**Rastreabilidade:** RF01
**Critérios de Aceitação:**

- [ ] **Dado que** insiro meu e-mail na recuperação, **quando** submeto, **então** recebo um link de redefinição válido por 1 hora; depois de 1 hora, o link mostra "Link expirado".

### US04 - Envio de Convites para a Equipe
> **Como** Decisor, **eu quero** enviar um convite de acesso para o e-mail da minha Analista, **para que** ela integre o ambiente da empresa.

!!! note "Após o MVP"
    No MVP, a Analista é criada pelo script de seed.

**Rastreabilidade:** RF02
**Critérios de Aceitação:**

- [ ] **Dado que** insiro um e-mail válido, **quando** envio o convite, **então** o sistema gera 1 link de uso único atrelado à `empresaId` da minha empresa, válido por 7 dias.
- [ ] **Dado que** o convite já foi aceito ou passaram 7 dias, **quando** alguém abre o mesmo link, **então** vê "Convite inválido ou expirado" e nenhum usuário é criado.
- [ ] **Dado que** sou Analista, **quando** tento enviar um convite, **então** a resposta é `403`.

### US05 - Aceitação do Convite
> **Como** Analista, **eu quero** aceitar o convite recebido por e-mail, **para que** crie minha senha e acesse a plataforma.

!!! note "Após o MVP"
    No MVP, a Analista é criada pelo script de seed.

**Rastreabilidade:** RF02
**Critérios de Aceitação:**

- [ ] **Dado que** clico num link de convite válido, **quando** defino minha senha, **então** meu usuário é criado com `role = analista` e a mesma `empresaId` de quem me convidou.

### US06 - Restrição de Acessos Sensíveis (Backend e Frontend)
> **Como** Sistema, **eu quero** bloquear a área de certidões para o perfil de Analista, **para que** o sigilo estratégico da empresa seja garantido.

**Rastreabilidade:** RF03, RNF06, ADR-0005
**Critérios de Aceitação:**

- [x] **Dado que** uma Analista faz login, **quando** o menu é carregado, **então** a opção "Certidões" não aparece.
- [x] **Dado que** uma Analista chama `GET /v1/certidoes`, **quando** a API responde, **então** o status é `403` com o código `ACESSO_NEGADO`.
- [x] **Dado que** um usuário envia `empresaId` de outra empresa na query ou no corpo, **quando** a API responde, **então** o status é `403` e nenhum dado da outra empresa é devolvido.
- [x] **Dado que** qualquer pessoa tenta ler ou escrever direto no Firestore pelo cliente, **quando** a regra é avaliada, **então** o acesso é negado (Security Rules deny-all).

---

## Épico 2: Motor de Busca e Triagem (Integração PNCP)

### US07 - Ingestão Automática do PNCP
> **Como** Sistema, **eu quero** consumir a API do PNCP diariamente, **para que** a base de editais do LicitaRadar esteja sempre atualizada sem intervenção manual.

**Rastreabilidade:** RF04 (Backend), ADR-0007
**Critérios de Aceitação:**

- [x] **Dado que** o workflow agendado roda 1 vez por dia, **quando** termina com sucesso, **então** os editais novos com recebimento de propostas aberto estão gravados, cada um identificado pelo número de controle do PNCP.
- [x] **Dado que** a ingestão roda 2 vezes seguidas sobre o mesmo intervalo, **quando** a segunda termina, **então** o número de editais na base é o mesmo da primeira (0 duplicados).
- [x] **Dado que** o PNCP responde `500`, dá timeout ou devolve JSON malformado, **quando** a coleta falha, **então** nenhum edital existente é apagado, as outras modalidades continuam e a falha fica registrada no resumo da execução.
- [ ] **Dado que** uma coleta foi interrompida, **quando** a próxima execução começa, **então** ela retoma do ponto onde a anterior parou.
- [ ] **Dado que** a coleta atinge o teto de documentos por execução, **quando** o teto é alcançado, **então** a execução para e guarda o ponto onde parou, para continuar na próxima.

### US08 - Configuração do Perfil da Empresa
> **Como** Decisor ou Analista, **eu quero** definir as palavras-chave, estados (UF), modalidades e faixa de valor, **para que** o sistema saiba que tipo de editais interessam à empresa.

**Rastreabilidade:** RF06 (Pré-requisito para o Score)
**Critérios de Aceitação:**

- [x] **Dado que** estou no meu perfil, **quando** adiciono termos (ex.: "computador", "notebook") e salvo, **então** `GET /v1/perfil` devolve exatamente os termos salvos e o próximo carregamento do feed já usa esse perfil.
- [x] **Dado que** informo um termo com menos de 2 caracteres, mais de 50 termos, UF repetida ou UF fora do padrão de 2 letras, **quando** salvo, **então** a API responde `400` indicando o campo inválido.
- [x] **Dado que** informo valor mínimo maior que o máximo, **quando** salvo, **então** vejo "O valor máximo deve ser maior ou igual ao mínimo" e nada é gravado.

### US09 - Visualizar Feed Ranqueado
> **Como** Analista, **eu quero** visualizar uma lista de editais ordenada pela aderência, **para que** os mais compatíveis apareçam no topo.

**Rastreabilidade:** RF04, RF06
**Critérios de Aceitação:**

- [x] **Dado que** abro o Feed, **quando** a lista carrega, **então** vejo no máximo 20 editais por página, ordenados do maior Score para o menor.
- [x] **Dado que** o prazo de um edital já passou (horário de Brasília), **quando** o Feed carrega, **então** ele não aparece; um edital que vence hoje ainda aparece.
- [x] **Dado que** dois editais têm o mesmo Score, **quando** a lista é ordenada, **então** o desempate é: prazo mais próximo, depois publicação mais recente, depois id.
- [x] **Dado que** existem mais de 20 editais, **quando** avanço a página, **então** recebo os próximos 20 sem repetir nenhum da página anterior.
- [x] **Dado que** a base local tem o golden set carregado, **quando** a primeira página é pedida, **então** o p95 do tempo de resposta da API é de no máximo 800 ms.
- [x] **Dado que** nenhum edital passa no perfil, **quando** o Feed carrega, **então** vejo o estado vazio com orientação para ajustar o perfil.

### US10 - Aplicar Filtros Dinâmicos
> **Como** Analista, **eu quero** filtrar os resultados por UF, modalidade, data e valor, **para que** encontre editais específicos sem perder a ordenação de Score.

**Rastreabilidade:** RF05
**Critérios de Aceitação:**

- [x] **Dado que** seleciono a UF "SP", **quando** aplico o filtro, **então** 100% dos editais exibidos são de SP e a ordem por Score se mantém.
- [x] **Dado que** combino UF e faixa de valor, **quando** aplico os dois, **então** só aparecem editais que cumprem ambos.
- [x] **Dado que** informo valor mínimo maior que o máximo no filtro, **quando** aplico, **então** vejo "O máximo deve ser maior ou igual ao mínimo" e o feed não é recarregado.
- [x] **Dado que** apliquei filtros, **quando** recarrego a página ou uso "voltar" do navegador, **então** os mesmos filtros continuam aplicados (estado guardado na URL).

### US11 - Cálculo Determinístico do Score
> **Como** Sistema, **eu quero** calcular o Score de Aderência (0 a 100), **para que** o edital possa ser classificado como Alta, Média ou Baixa compatibilidade.

**Rastreabilidade:** RF06, ADR-0008, [Regra do Score](../requirements/produto/negocio/Regradenegocio/score.md)
**Critérios de Aceitação:**

- [x] **Dado que** um edital é avaliado, **quando** o Score é calculado, **então** a nota é um número inteiro entre 0 e 100.
- [x] **Dado que** a nota foi calculada, **quando** é classificada, **então** fica em Alta se for de 80 a 100, Média se for de 50 a 79 e Baixa se for de 0 a 49.
- [x] **Dado que** um edital não tem nenhuma palavra-chave do perfil, **quando** é avaliado, **então** é descartado e não aparece no Feed.
- [x] **Dado que** o valor do edital está mais de 10% fora da faixa do perfil, **quando** é avaliado, **então** é descartado.
- [x] **Dado que** o mesmo edital e o mesmo perfil são avaliados 2 vezes, **quando** comparo as notas, **então** são idênticas.
- [x] **Dado que** existe a tabela de 10 casos de teste do Score, incluindo valor igual ao limite da faixa e limite + R$ 0,01, **quando** a suíte roda, **então** os 10 casos passam.

### US12 - Acesso a Detalhes e Anexos
> **Como** Analista, **eu quero** abrir o detalhe do edital, **para que** possa ler a descrição completa e chegar ao documento original.

**Rastreabilidade:** RF04
**Critérios de Aceitação:**

- [x] **Dado que** clico num edital do feed, **quando** o detalhe abre, **então** vejo objeto, órgão, UF, modalidade, valor estimado, data de encerramento e o Score com a sua faixa.
- [x] **Dado que** o detalhe está aberto, **quando** clico em "Ver no PNCP", **então** a página original do edital no portal abre numa nova aba.
- [x] **Dado que** o edital não tem valor estimado, **quando** o detalhe abre, **então** o campo mostra "Não informado" em vez de R$ 0,00.

### US13 - Recomendar Edital
> **Como** Analista, **eu quero** marcar um edital promissor como "Recomendado", **para que** ele seja enviado para a análise do Decisor.

!!! note "Após o MVP"
    Faz parte do fluxo de decisão, substituído no MVP por "Acompanhar edital" (US20). Ver o [Escopo do MVP](../requirements/produto/negocio/visao/escopo.md).

**Rastreabilidade:** RF07
**Critérios de Aceitação:**

- [ ] **Dado que** clico na "Estrela" de um edital, **quando** a ação é registrada, **então** esse edital aparece no Dashboard do Decisor em até 5 segundos.

---

## Épico 3: Gestão Documental e Conformidade

### US14 - Upload de Novas Certidões
> **Como** Decisor, **eu quero** fazer o upload de certidões informando a data de validade, **para que** a documentação fique armazenada na nuvem.

**Rastreabilidade:** RF08, RF09
**Critérios de Aceitação:**

- [x] **Dado que** anexo um PDF, JPG ou PNG de até 5 MB e informo uma data de validade, **quando** envio, **então** o documento aparece na lista de certidões com o status calculado.
- [x] **Dado que** anexo um arquivo de 5 MB + 1 byte, **quando** submeto, **então** o upload é recusado com a mensagem de limite de 5 MB.
- [x] **Dado que** anexo um arquivo cujo conteúdo não é PDF, JPG nem PNG (mesmo com a extensão trocada), **quando** submeto, **então** o upload é recusado.
- [x] **Dado que** tento gravar sem a "Data de validade", **quando** clico em Enviar, **então** a ação é bloqueada com erro no campo.

### US15 - Atualização de Certidão (Renovação)
> **Como** Decisor, **eu quero** substituir uma certidão prestes a vencer por uma nova, **para que** o alerta desapareça.

**Rastreabilidade:** RF08, RF10
**Critérios de Aceitação:**

- [x] **Dado que** submeto uma certidão renovada, **quando** o *upload* conclui, **então** o arquivo anterior fica inativo, a nova data de validade passa a valer e o status é recalculado na mesma resposta.

### US16 - Alertas Visuais de Vencimento
> **Como** Decisor, **eu quero** receber um alerta destacado para certidões próximas do vencimento, **para que** evite inabilitações em processos.

**Rastreabilidade:** RF10
**Critérios de Aceitação (dias de calendário, fuso de Brasília):**

- [x] **Dado que** faltam de 0 a 15 dias para o vencimento, **quando** entro no painel, **então** a certidão aparece como "Urgente".
- [x] **Dado que** faltam de 16 a 30 dias, **quando** entro no painel, **então** a certidão aparece como "Atenção".
- [x] **Dado que** faltam 31 dias ou mais, **quando** entro no painel, **então** a certidão aparece como "Em dia", sem alerta.
- [x] **Dado que** a validade era ontem, **quando** entro no painel, **então** a certidão aparece como "Vencida".
- [x] **Dado que** são 23:59:59 e depois 00:00:00 (horário de Brasília), **quando** consulto a mesma certidão, **então** os dias restantes diminuem em 1 exatamente na virada do dia.

---

## Épico 4: Fluxo de Decisão (após o MVP)

!!! note "Após o MVP"
    Este épico ficou fora do MVP. No lugar dele entra "Acompanhar edital" (US20), no Épico 5. Ver o [Escopo do MVP](../requirements/produto/negocio/visao/escopo.md).

### US17 - Dashboard de Decisão
> **Como** Decisor, **eu quero** acessar um painel consolidado apenas com os editais recomendados, **para que** não perca tempo analisando ruído.

**Rastreabilidade:** RF11
**Critérios de Aceitação:**

- [ ] **Dado que** entro no Dashboard, **quando** a lista carrega, **então** 100% dos editais exibidos foram marcados com a "Estrela" pela Analista (US13) e nenhum outro aparece.

### US18 - Aprovar Edital para Disputa
> **Como** Decisor, **eu quero** aprovar um edital recomendado, **para que** ele avance para a fase de preparação de proposta.

**Rastreabilidade:** RF12
**Critérios de Aceitação:**

- [ ] **Dado que** aprovo uma recomendação, **quando** confirmo, **então** o edital sai de "Recomendados" e aparece em "Em Disputa", com a data e o autor da aprovação.

### US19 - Descartar Oportunidade
> **Como** Decisor, **eu quero** descartar um edital recomendado, **para que** a equipe saiba que não vamos concorrer.

**Rastreabilidade:** RF12
**Critérios de Aceitação:**

- [ ] **Dado que** clico em "Descartar", **quando** a ação é gravada, **então** o edital sai da minha fila e a Analista vê o status "Descartado" no mesmo edital.

---

## Épico 5: Acompanhamento e Alertas

### US20 - Acompanhar Edital
> **Como** Analista ou Decisor, **eu quero** marcar um edital do feed como de interesse e atualizar a sua etapa, **para que** a equipe saiba o que está em andamento e não perca prazos.

!!! info "Must have no MVP"
    É a jornada nova do Checkpoint 3 (15/11/2026) e passou de *Should have* para *Must have* em 09/11/2026. Corresponde à Jornada 2 do documento de [Jornadas](../requirements/produto/jornadas.md). Ver o [Escopo do MVP](../requirements/produto/negocio/visao/escopo.md).

**Rastreabilidade:** Jornada 2, [Escopo do MVP](../requirements/produto/negocio/visao/escopo.md)
**Critérios de Aceitação (prazo em dias de calendário, fuso de Brasília, como na US16):**

- [x] **Dado que** clico em "Acompanhar" num edital do feed, **quando** a ação é gravada, **então** o edital aparece no quadro "Acompanhados", na coluna "Interessado" com a etapa "Interessado".
- [x] **Dado que** o edital já está acompanhado, **quando** clico em "Acompanhar" de novo, **então** a API responde `200` com o registro existente e a lista continua com 1 único item para esse edital.
- [x] **Dado que** sou Analista ou Decisor da empresa, **quando** mudo a etapa, **então** só posso avançar uma etapa por vez (Interessado → Preparando → Enviado → Resultado) ou voltar de Preparando para Interessado, e o edital aparece na coluna da nova etapa.
- [x] **Dado que** o edital está em Enviado ou Resultado, **quando** tento voltar para uma etapa anterior ou saltar etapas, **então** a API responde `422` e a etapa não muda.
- [x] **Dado que** levo o edital para Resultado, **quando** gravo, **então** tenho que escolher "Venceu" ou "Não venceu", e a etapa não pode mais ser alterada.
- [x] **Dado que** o edital está em Interessado ou Preparando, **quando** clico em "Deixar de acompanhar", **então** ele sai da lista e pode ser acompanhado de novo; em Enviado ou Resultado a opção não aparece.
- [x] **Dado que** a lista "Acompanhados" carrega, **quando** há editais, **então** eles vêm ordenados pelo prazo mais próximo e:
    - faltam de 0 a 3 dias: aparece o destaque "Prazo próximo";
    - faltam 4 dias ou mais: sem destaque;
    - o prazo já passou e o edital está em Interessado ou Preparando: aparece "Prazo encerrado" e o edital vai para o fim da lista.
- [x] **Dado que** sou de outra empresa, **quando** tento ler ou mudar um edital acompanhado, **então** a API responde `403`.
- [x] **Dado que** o edital ou o acompanhamento não existe, **quando** faço qualquer ação sobre ele, **então** a API responde `404`.
- [x] **Dado que** a base local tem o golden set carregado, **quando** a lista "Acompanhados" é pedida, **então** o p95 do tempo de resposta é de no máximo 800 ms na leitura e 1,5 s na escrita.
- [x] **Dado que** chamo qualquer rota de acompanhamento sem token ou com token inválido/expirado, **quando** a requisição chega, **então** a resposta é `401`.

### US21 - Contador de Editais Novos
> **Como** Analista ou Decisor, **eu quero** ver quantos editais novos entraram no meu feed desde a última vez que o abri, **para que** saiba se vale a pena revisar o feed hoje.

!!! note "Após o MVP"
    No MVP, o alerta dentro da plataforma é o selo de vencimento das certidões (US16). O contador depende da ingestão do PNCP e de guardar a última visita de cada usuário, e fica como *Could have*. Ver o [Escopo do MVP](../requirements/produto/negocio/visao/escopo.md).

**Rastreabilidade:** RF10, [Escopo do MVP](../requirements/produto/negocio/visao/escopo.md)
**Critérios de Aceitação (o contador é por usuário; "última visita" = última vez que abri o Feed):**

- [ ] **Dado que** a ingestão gravou editais aderentes ao meu perfil depois da última vez que abri o Feed, **quando** abro a plataforma, **então** vejo "N editais novos" no menu do Feed; abrir só a plataforma não zera o contador.
- [ ] **Dado que** abri o feed, **quando** volto ao menu, **então** o contador volta a zero.
- [ ] **Dado que** é o meu primeiro acesso, **quando** abro a plataforma, **então** N é igual ao total de editais aderentes ao perfil da empresa.
- [ ] **Dado que** a Analista e o Decisor são da mesma empresa, **quando** a Analista abre o Feed, **então** o contador do Decisor não muda.