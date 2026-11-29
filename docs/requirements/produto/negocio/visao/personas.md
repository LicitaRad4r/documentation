# Personas e Anti-Personas do Usuário

O LicitaRadar foi desenhado para PMEs fornecedoras do setor público. A operação é dividida entre o **Decisor** (responsável pela empresa e pelos documentos legais) e a **Analista** (responsável pela triagem do dia a dia). No sistema, esses são os dois papéis do token: `decisor` e `analista`.

Abaixo estão as personas que orientam o produto e as anti-personas, que delimitam o que o MVP não atende.

!!! note "Persona é hipótese"
    Nomes, idades e falas são ilustrativos. O modelo de permissões e as dores partem do problema definido para o projeto.

---

## O que cada papel faz no MVP

| Funcionalidade | Decisor | Analista |
| :--- | :---: | :---: |
| Login com e-mail e senha | Sim | Sim |
| Configurar o perfil da empresa (termos, UFs, modalidades, faixa de valor) | Sim | Sim |
| Ver o feed ranqueado, filtrar e abrir o detalhe do edital | Sim | Sim |
| Acompanhar editais no quadro (Interessado → Preparando → Enviado → Resultado) | Sim | Sim |
| Ver, enviar e renovar certidões | Sim | **Não**: o menu "Certidões" não aparece e a API responde `403` |
| Ver dados de outra empresa | Não | Não |

No MVP, as empresas e os usuários são criados por **script de seed** (uma empresa com um Decisor e uma Analista). O convite da Analista pelo Decisor e o fluxo de recomendação e aprovação ficam para depois do MVP (ver [Escopo do MVP](escopo.md)).

---

## 1. O Decisor: Bruno 

> "A responsabilidade legal e financeira da empresa é minha. Preciso de uma plataforma onde os documentos da empresa estejam seguros e que me mostre só o que vale a pena disputar, sem perder horas procurando."

| Perfil | Detalhes |
| :--- | :--- |
| **Cargo** | Sócio e Diretor Comercial |
| **Empresa** | PME de tecnologia que presta serviços a órgãos públicos, 25 funcionários |
| **Responsabilidade** | Decide de quais licitações a empresa participa e conduz a inscrição nos portais oficiais. |
| **Papel no sistema** | `decisor`: acesso a todas as funcionalidades da empresa. |

### Papel e permissões no LicitaRadar

- **Certidões (exclusivo do Decisor):** é o único que vê, envia e renova as certidões da empresa, com a data de validade de cada uma.
- **Triagem e acompanhamento:** pode configurar o perfil, usar o feed e mover editais no quadro de acompanhamento, como a Analista.
- **Decisão:** acompanha pelo quadro os editais que a equipe escolheu e decide quais vão adiante até o envio da proposta.

### Dores e necessidades

- **Segurança da informação:** não quer dividir o controle dos documentos legais com perfis operacionais.
- **Risco de inabilitação:** teme ser desclassificado de um edital porque uma certidão venceu sem que ele soubesse.
- **Custo de oportunidade:** precisa ter certeza de que a equipe não está deixando passar editais valiosos por causa de filtros manuais mal feitos.

### Critério de sucesso do Bruno

Abrir o LicitaRadar e ver, pelo selo de cada certidão, que a documentação está em dia, e saber pelo quadro de acompanhamento em que etapa está cada edital que a empresa decidiu disputar.

---

## 2. A Analista: Mariana Costa

> "Meu trabalho é encontrar editais em que a empresa se encaixa. O LicitaRadar me ajuda a limpar o ruído do PNCP e a não perder o prazo dos editais que escolhemos."

| Perfil | Detalhes |
| :--- | :--- |
| **Cargo** | Analista de Licitações |
| **Empresa** | PME de tecnologia que presta serviços a órgãos públicos, 25 funcionários |
| **Responsabilidade** | Encontra os editais mais relevantes e cuida da preparação até o envio. |
| **Papel no sistema** | `analista`: tudo, menos as certidões. |

### Papel e permissões no LicitaRadar

- **Sem acesso às certidões:** não vê nem altera os documentos legais da empresa.
- **Triagem:** sua principal ferramenta é o feed ordenado pelo Score de Aderência, com busca, filtros e o detalhe de cada edital.
- **Perfil da empresa:** ajusta os termos, as UFs, as modalidades e a faixa de valor quando percebe que o feed está trazendo ruído.
- **Acompanhamento:** clica em "Acompanhar" nos editais escolhidos e move cada um pelo quadro até o resultado, de olho nos prazos destacados.

### Dores e necessidades

- **Exaustão operacional:** perde horas lendo editais longos só para descobrir que a empresa não atende aos requisitos.
- **Sistemas lentos:** precisa de filtros rápidos, que destaquem valores e UFs.
- **Prazos espalhados:** controla o andamento dos editais em planilha e corre o risco de perder uma data.

### Critério de sucesso da Mariana

Entrar no LicitaRadar, achar rápido as melhores licitações da semana no topo do feed, colocá-las no quadro de acompanhamento e não perder nenhum prazo.

---

## 3. Anti-Personas (quem o LicitaRadar NÃO atende)

Para manter o MVP focado nas dores das PMEs, o sistema deixa de fora as funcionalidades que não geram valor direto para as personas principais. Os perfis abaixo **não são contemplados** pelas decisões de arquitetura e design do LicitaRadar.

### Thiago, o "Operador de Robôs de Lance" (foco em automação de disputa)

- **Quem é:** um representante comercial que participa de dezenas de pregões por dia usando robôs de lance. Seu foco é volume e ganho por insistência (lances automáticos de centavos a menos).
- **Por que é uma anti-persona:** o LicitaRadar é uma ferramenta de triagem, acompanhamento e conformidade documental. O produto não inclui envio de propostas, integração com salas de disputa nem automação de lances.

### Roberto, a "Grande Corporação" (foco em complexidade de software)

- **Quem é:** gerente de contratos de uma multinacional com 800 funcionários, vários diretores e um departamento jurídico completo.
- **Por que é uma anti-persona:** a corporação exige aprovações em muitos níveis hierárquicos e integrações com ERPs (por exemplo, SAP). O LicitaRadar é propositalmente enxuto, com dois papéis (Decisor e Analista), para não burocratizar o processo das PMEs.