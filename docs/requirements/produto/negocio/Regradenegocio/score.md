# Cálculo do Score de Aderência

## Resumo
O Score de Aderência é o núcleo de inteligência do LicitaRadar (**ADR-0008**). Ele utiliza os filtros do Perfil de Fornecedor para eliminar editais fora do escopo e ranquear as oportunidades elegíveis com uma nota de 0 a 100. O objetivo é poupar o tempo de triagem manual da Analista e destacar as oportunidades mais aderentes para o Decisor. O cálculo está em `server/src/score/score.ts`.

---

## 1. Princípios Arquiteturais

Conforme definido nas Decisões Técnicas da equipe, o cálculo segue os seguintes princípios:
* **Determinístico (ADR-0008):** A nota depende exclusivamente de três entradas (perfil da empresa, edital e data de referência). As mesmas entradas produzem sempre o mesmo resultado, sem o uso de IA ou semântica avançada neste MVP.
* **Baixo Custo de Processamento:** O cálculo usa apenas os campos estruturados da API do PNCP (objeto, órgão, UF, modalidade, valor, datas), sem ler os PDFs dos editais.
* **Configurável:** Pesos, faixas e limiares são constantes no código, o que permite calibrá-los rapidamente depois das demonstrações de validação.
* **Explicável:** Como o cálculo é determinístico, os pontos de cada critério podem ser refeitos a qualquer momento a partir do perfil e do edital. No MVP, a base guarda apenas a nota final e a faixa.

---

## 2. Motor de Cálculo: A Lógica de Pontuação

A avaliação de cada edital ocorre em três passos sequenciais:

### Passo 1: Funil Eliminatório
Critérios excludentes. Se o edital falhar em qualquer um destes pontos, ele é **descartado** e nenhum score é gerado para aquela PME:

| Critério | Condição de Eliminação (Descarte) |
| :--- | :--- |
| **Termos-chave** | Nenhum termo do perfil corresponde ao texto do objeto do edital. |
| **Categoria (segmento)** | A empresa definiu um segmento e o do edital é diferente. Só descarta quando os dois lados informam o segmento (ver [Filtros](filtros.md#26-filtro-de-categoria-segmento)). |
| **Prazo** | O prazo restante é inferior ao prazo mínimo do perfil (padrão: 3 dias úteis) ou já expirou. |
| **Modalidade** | A modalidade do edital não está na lista de modalidades aceitas pela empresa. |
| **Valor** | O valor estimado do edital está **mais de 10%** fora da faixa configurada pela empresa. |

### Passo 2: Pontuação por Pesos
Os editais que sobrevivem ao funil recebem pontos. Com o perfil completo, a soma máxima é 100:

| Critério | Regra de Pontuação | Peso Máx |
| :--- | :--- | :---: |
| **Termos-chave** | **40 pts:** Termo exato ou expressão composta completa.<br>**20 pts:** Correspondência parcial (palavras separadas ou radical). | **40** |
| **Localidade (UF)** | **25 pts:** UF do órgão corresponde às UFs do perfil.<br>**0 pts:** Caso contrário. | **25** |
| **Valor Estimado** | **15 pts:** Dentro da faixa configurada.<br>**5 pts:** Até 10% fora da faixa estipulada.<br>**0 pts:** Valor não informado. | **15** |
| **Prazo** | **10 pts:** 8 dias úteis ou mais.<br>**5 pts:** De 4 a 7 dias úteis.<br>**0 pts:** Menos de 4 dias úteis (mas acima do mínimo). | **10** |
| **Modalidade** | **10 pts:** É a modalidade prioritária da PME (a primeira da lista do perfil).<br>**5 pts:** É outra modalidade aceita. | **10** |
| **Total** | A soma máxima possível com todos os critérios. | **100** |

### Passo 3: Reescala (Critérios Opcionais)
Filtros como UF, Valor e Modalidade são opcionais. Se a PME não configurar um deles, o critério sai do cálculo e a nota final é reescalada, para que o teto continue em 100 pontos:
`Score = arredondar( 100 × pontos obtidos ÷ soma dos pesos dos critérios configurados )`

*(Nota: os termos-chave e o prazo são obrigatórios, então a base de cálculo nunca é inferior a 50.)*

---

## 3. Armazenamento e Gatilhos de Recálculo

Para respeitar as cotas do plano gratuito do Firestore (ADR-0005), os dados ficam divididos assim:

* **Editais (globais):** a ingestão do PNCP grava cada edital normalizado uma única vez, de forma idempotente, na coleção `editais`, servindo todas as empresas (ADR-0007).
* **Scores (por empresa):** a nota final e a faixa de cada edital aprovado no funil ficam na coleção `scores`, num documento por empresa e edital. Os editais descartados não geram documento de score.

**Quando ocorre o recálculo do Score?**

1. Na **ingestão diária** de editais do PNCP, feita por um workflow agendado do GitHub Actions: o sistema calcula o score de todas as empresas para os editais daquele lote. É o único gatilho em funcionamento no MVP.
2. Na **edição do Perfil de Fornecedor** (planejado): salvar o perfil deve reavaliar os editais com prazo aberto daquela empresa. **Pendente:** hoje o perfil novo só vale a partir da próxima ingestão (ver riscos no [Escopo do MVP](../visao/escopo.md)).

Como os pontos de "Prazo" mudam com a passagem dos dias úteis, a nota de um edital só é atualizada quando ele volta a ser avaliado na ingestão. Não há um job separado de recálculo à meia-noite.

**Refinamento do Feed vs Recálculo:**
Quando a Analista usa os filtros rápidos da interface, o sistema **não recalcula o score**. A filtragem é feita no backend (Fastify) sobre os scores e editais já gravados no Firestore, restringindo apenas o que é exibido.

---

## 4. Classificação Visual (UI)

O frontend mostra a nota nas seguintes faixas visuais para organizar o feed:

| UI | Nota | Significado | Posição no Feed |
| :--- | :---: | :--- | :--- |
| 🟢 **Alta Aderência** | 80 a 100 | "Padrão ouro" - cruzamento perfeito com a estratégia da PME. | Topo |
| 🟡 **Média Aderência** | 50 a 79 | Boas oportunidades, mas que requerem revisão (ex: valor no limiar). | Meio |
| 🔴 **Baixa Aderência** | 0 a 49 | Passaram no funil, mas não se destacam nos pesos. | Final |

*Critérios de desempate no Feed:* Maior nota > Prazo limite mais próximo > Publicação recente > ID do Edital.

---

## 5. Casos de Teste (Golden Set) para QA

Conforme definido na Estratégia de Testes (**ADR-0009**), este cenário serve de *Golden Set* para a validação automatizada com o Vitest.

**Perfil de Referência (Data: 15/10/2026):**
* **Termos:** notebook, impressora
* **UFs:** DF, GO
* **Valor:** R$ 50.000 a R$ 500.000
* **Modalidade:** Pregão eletrônico
* **Prazo Min:** 3 dias úteis

**Resultados Esperados (Massa de Teste):**

| ID | Cenário | Resultado Esperado | Status |
| :--- | :--- | :--- | :--- |
| **A** | "Aquisição de notebooks", DF, R$ 180.000, 9 dias úteis, pregão | **100 pontos** (40+25+15+10+10) | 🟢 Alta |
| **B** | Termo na descrição, GO, R$ 520.000, 5 dias úteis, pregão | **65 pontos** (20+25+5+5+10) | 🟡 Média |
| **C** | Igual ao "A", mas situado no RS | **75 pontos** (40+0+15+10+10) | 🟡 Média |
| **D** | Valor de R$ 700.000 (muito acima da tolerância de 10% da faixa) | **Descartado** | Falha Valor |
| **E** | Prazo limite de apenas 2 dias úteis | **Descartado** | Falha Prazo |
| **F** | Objeto não contém "notebook" nem "impressora" | **Descartado** | Falha Termo |

---

## 6. Fora do Escopo (MVP)
Para caber no prazo do MVP, ficam de fora de propósito:
* Inteligência Artificial para ler "fornecimento nacional/remoto" dentro do PDF.
* Histórico preditivo de vitórias para pesar modalidades.
* Exclusão semântica avançada de palavras negativas compostas.

## Casos tabelados (critério de aceite do Caderno)

Perfil: termo "notebook", UF DF, modalidades [pregão eletrônico, concorrência],
faixa de valor R$ 10.000,00 a R$ 100.000,00. Edital base: termo no objeto, DF,
pregão eletrônico, R$ 50.000,00, 10 dias úteis de prazo.

| # | Variação do edital base | Resultado esperado |
| :- | :--- | :--- |
| 1 | Nenhuma (edital ideal) | 100 · Alta |
| 2 | Valor = R$ 100.000,00 (limite da faixa) | 100 · Alta |
| 3 | Valor = R$ 100.000,01 (limite + R$ 0,01) | 90 · Alta |
| 4 | Valor = R$ 110.000,00 (limite + 10%, tolerância) | 90 · Alta |
| 5 | Valor = R$ 110.000,01 (tolerância + R$ 0,01) | Descartado (valor) |
| 6 | Valor = R$ 9.999,99 (mínimo − R$ 0,01) | 90 · Alta |
| 7 | Sem valor estimado | 85 · Alta |
| 8 | Termo só na descrição | 80 · Alta (fronteira da faixa) |
| 9 | UF = SP | 75 · Média |
| 10 | Sem nenhum termo do perfil | Descartado (termo) |

Teste: `server/tests/unit/score.test.ts`, bloco "Casos tabelados do Caderno".