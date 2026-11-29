# Jornadas do Usuário

Esta página mapeia as jornadas ponta a ponta do LicitaRadar. Cada jornada descreve a experiência do usuário, do gatilho inicial até o motivo para voltar, e liga cada etapa às Histórias de Usuário (US).

As jornadas estão em ordem de prioridade: primeiro as que entram no MVP e, no fim, a que fica para depois do MVP.

## Visão geral

| Jornada | Persona | Histórias | No MVP? |
| :--- | :--- | :--- | :--- |
| 1 — Triagem de oportunidades | Mariana (Analista) | US07, US08, US09, US10, US11, US12 | **Sim.** |
| 2 — Acompanhamento até o resultado | Mariana (Analista) | US20 | **Sim.** É a jornada nova do Checkpoint 3 (15/11/2026). |
| 3 — Conformidade documental | Bruno (Decisor) | US14, US15, US16 | **Sim.** O alerta de vencimento (US16) é o alerta do MVP. |
| 4 — Acesso com isolamento de segurança | Bruno e Mariana | US02, US06 | **Sim**, com as contas criadas por script de seed. |
| 5 — Funil de decisão do Decisor | Bruno (Decisor) | US13, US17, US18, US19 | **Depois do MVP.** |

A numeração acima é a das jornadas do produto. O [Escopo do MVP](negocio/visao/escopo.md) usa a numeração do Caderno B2B (lá, por exemplo, o acompanhamento é a jornada 3).

**Como ler os diagramas:** cada jornada passa por quatro fases (Descoberta, Preparação, Ação principal e Retenção). A nota de cada etapa, de 1 a 5, é a satisfação de quem a vive: 1 é frustração e 5 é satisfação. Abaixo de cada etapa aparece quem participa dela.

---

## Jornada 1 — Mariana (Analista) faz a triagem de oportunidades

1. **Descoberta:** todo dia, Mariana procura editais novos em vários portais e perde muito tempo com editais que não servem para a empresa.
2. **Preparação:** ela entra no LicitaRadar e configura o perfil da empresa: palavras-chave (por exemplo, "software" e "computador"), UFs, modalidades e a faixa de valor aceitável (US08).
3. **Ação principal:** o sistema faz o trabalho pesado. A ingestão diária traz os editais do PNCP (US07) e calcula o Score de Aderência de cada um (US11). Mariana abre o feed e vê a lista já ordenada (US09), filtra por UF, modalidade ou valor (US10) e abre o detalhe dos editais mais promissores (US12).
4. **Retenção:** Mariana volta todo dia, porque a ingestão traz editais novos automaticamente. Nos melhores, clica em "Acompanhar" e segue o andamento na Jornada 2 (US20).

```mermaid
%%{init: {"journey": {"leftMargin": 70, "width": 95, "taskMargin": 8, "diagramMarginX": 10}}}%%
journey
    title Jornada 1 - Triagem
    section Descoberta
      Busca em portais: 1: Mariana
      Lê editais inúteis: 1: Mariana
    section Preparação
      Perfil (US08): 3: Mariana
    section Ação principal
      PNCP (US07): 4: Sistema
      Calcula score (US11): 4: Sistema
      Vê o feed (US09): 5: Mariana, Sistema
      Filtra (US10): 4: Mariana
      Detalhe (US12): 4: Mariana
    section Retenção
      Volta todo dia: 5: Mariana
```

---

## Jornada 2 — Mariana (Analista) acompanha os editais até o resultado

1. **Descoberta:** depois de escolher os editais, a equipe controla o andamento numa planilha. Um prazo passa despercebido e a proposta não é enviada a tempo.
2. **Preparação:** no feed ou no detalhe, Mariana clica em "Acompanhar" nos editais que a empresa vai disputar. Eles entram no quadro "Acompanhados", na coluna "Interessado" (US20).
3. **Ação principal:** conforme o trabalho avança, Mariana move o edital para "Preparando" e depois para "Enviado", uma etapa por vez. Em cada coluna, os editais ficam ordenados pelo prazo mais próximo. Os que vencem em até 3 dias corridos aparecem com o selo "Prazo próximo". Se o prazo passou e o edital ainda está em "Interessado" ou "Preparando", ele recebe o selo "Prazo encerrado" e vai para o fim da lista (US20).
4. **Retenção:** ao abrir o quadro, Mariana vê na hora o que está perto do prazo. Quando sai o resultado, ela move o edital para "Resultado" e escolhe "Venceu" ou "Não venceu". A partir daí, a etapa não muda mais e o edital fecha o ciclo.

```mermaid
%%{init: {"journey": {"leftMargin": 70, "width": 95, "taskMargin": 8, "diagramMarginX": 10}}}%%
journey
    title Jornada 2 - Acompanhamento
    section Descoberta
      Usa planilha: 1: Mariana
      Perde um prazo: 1: Mariana
    section Preparação
      Acompanha (US20): 4: Mariana
    section Ação principal
      Move (US20): 4: Mariana
      Destaca prazo curto: 5: Sistema
    section Retenção
      Registra resultado: 5: Mariana
```

---

## Jornada 3 — Bruno (Decisor) mantém a conformidade documental

1. **Descoberta:** Bruno sabe que ganhar uma licitação não adianta nada se a empresa for inabilitada por uma certidão vencida no dia da disputa.
2. **Preparação:** Bruno envia as certidões da empresa (PDF, JPG ou PNG de até 5 MB) e informa a data de validade de cada uma (US14).
3. **Ação principal:** o sistema calcula o prazo de cada certidão toda vez que a página abre. Um dia, Bruno vê o selo "Urgente" numa certidão que vence em 12 dias (US16). As faixas são: Vencida (já passou), Urgente (0 a 15 dias), Atenção (16 a 30 dias) e Em dia (31 dias ou mais).
4. **Retenção:** Bruno tira a certidão nova no órgão emissor e faz a renovação na plataforma, com o arquivo e a nova validade (US15). O selo volta para "Em dia" e a empresa continua habilitada.

```mermaid
%%{init: {"journey": {"leftMargin": 70, "width": 95, "taskMargin": 8, "diagramMarginX": 10}}}%%
journey
    title Jornada 3 - Certidões em dia
    section Descoberta
      Medo de inabilitar: 1: Bruno
    section Preparação
      Envia (US14): 3: Bruno
    section Ação principal
      Calcula prazos: 4: Sistema
      Alerta (US16): 2: Bruno, Sistema
    section Retenção
      Renova (US15): 4: Bruno
      Segue habilitada: 5: Bruno
```

---

## Jornada 4 — A equipe entra com acessos separados

No MVP, as empresas e os usuários são criados por script de seed. O cadastro self-service (US01) e o convite por e-mail (US04, US05) ficam para depois do MVP.

1. **Descoberta:** a empresa decidiu usar o LicitaRadar. Bruno quer a Analista trabalhando na plataforma, mas sem acesso às certidões.
2. **Preparação:** as contas são criadas pelo script: Bruno como Decisor e Mariana como Analista, ligados à mesma empresa.
3. **Ação principal:** Mariana entra com e-mail e senha (US02). O token traz o papel dela ("analista") e a empresa a que pertence. Depois de 4 horas sem atividade, a sessão termina e ela volta para a tela de login.
4. **Retenção:** a confiança vem do isolamento. Para Mariana, o menu "Certidões" não aparece e a API recusa o acesso (`403`). Nenhuma empresa vê os dados de outra, e o acesso direto ao Firestore é negado pelas regras (US06).

```mermaid
%%{init: {"journey": {"leftMargin": 70, "width": 95, "taskMargin": 8, "diagramMarginX": 10}}}%%
journey
    title Jornada 4 - Acessos separados
    section Descoberta
      Separar acessos: 2: Bruno
    section Preparação
      Contas pelo seed: 4: Sistema
    section Ação principal
      Login (US02): 4: Mariana
      Vira Analista: 5: Sistema
    section Retenção
      Bloqueio (US06): 5: Sistema
      Confia no sistema: 5: Bruno
```

---

## Jornada 5 — Bruno (Decisor) avalia o funil de editais (depois do MVP)

!!! note "Depois do MVP"
    Esta jornada ficou fora do MVP. No lugar dela entrou a Jornada 2, de acompanhamento, que resolve a perda de prazos com menos funcionalidades. A recomendação pode voltar depois como uma etapa antes de "Interessado". Ver a decisão no [Escopo do MVP](negocio/visao/escopo.md).

1. **Descoberta:** Bruno precisa decidir em quais licitações a empresa vai investir, mas não tem tempo para ler centenas de editais.
2. **Preparação:** ele abre um painel de decisão exclusivo, que mostra só os editais que Mariana marcou como "Recomendados" (US13, US17).
3. **Ação principal:** Bruno avalia o resumo e o valor de cada edital recomendado e decide "Aprovar", para começar a montar a proposta (US18), ou "Descartar", tirando o edital da fila (US19).
4. **Retenção:** os editais aprovados vão para a fila "Em disputa", e Bruno acompanha o funil de vendas da empresa.

```mermaid
%%{init: {"journey": {"leftMargin": 70, "width": 95, "taskMargin": 8, "diagramMarginX": 10}}}%%
journey
    title Jornada 5 - Funil de decisão
    section Descoberta
      Sem tempo: 1: Bruno
    section Preparação
      Painel (US17): 4: Bruno, Sistema
    section Ação principal
      Avalia resumo: 4: Bruno
      Aprova (US18): 5: Bruno
      Descarta (US19): 4: Bruno, Mariana
    section Retenção
      Em disputa: 5: Bruno
```