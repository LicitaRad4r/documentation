# Visão Geral do Produto

## Resumo
O LicitaRadar é uma plataforma SaaS B2B que ajuda Pequenas e Médias Empresas (PMEs) a participar de compras públicas. Ele coleta e ranqueia os editais do Portal Nacional de Contratações Públicas (PNCP) por aderência ao perfil da empresa, acompanha cada edital escolhido até o resultado e alerta, dentro da plataforma, sobre as certidões de habilitação vencidas ou perto de vencer.

---

## A Essência do Produto

<div class="grid cards" markdown>

-   **Para**

    ---

    Empresas fornecedoras (PMEs) que já atuam ou desejam ingressar no mercado de compras públicas. *(Mais detalhes em [Personas](personas.md)).*
    
-   **Cujo problema é**

    ---

    A sobrecarga operacional da equipe comercial, a perda de tempo com triagem manual, a perda de prazos e a inabilitação por certidões vencidas.

-   **O LicitaRadar é**

    ---

    Um assistente (SaaS B2B) que automatiza a busca, a triagem e o ranqueamento de editais, acompanha os prazos dos editais escolhidos e monitora a validade das certidões.

-   **Diferente de**

    ---

    Plataformas de volume massivo (como ConLicitação, que geram ruído) ou plataformas focadas em automação de lances (como Effecti, que são caras e complexas).


</div>

---
## Como o LicitaRadar se diferencia

Enquanto os concorrentes focam em volume de dados ou em automação de lances, o LicitaRadar combina curadoria inteligente com gestão de risco:

1. **Score de Aderência:** em vez de entregar uma lista infinita de editais, o sistema usa um cálculo determinístico para ranquear as oportunidades, colocando no topo as que fazem sentido para o perfil da empresa (termos, UF, modalidade, valor e prazo).
2. **Acompanhamento até o resultado:** a concorrência foca em encontrar o edital. O LicitaRadar segue com a empresa depois da escolha, num quadro com as etapas Interessado, Preparando, Enviado e Resultado, destacando os prazos próximos.
3. **Controle integrado de certidões:** o LicitaRadar acompanha o usuário até a fase de habilitação, alertando sobre as certidões vencidas ou perto de vencer e evitando que a empresa seja desclassificada por falhas burocráticas.
4. **Foco exclusivo nas PMEs:** interface simples, sem excesso de funcionalidades complexas, pensada para o decisor (retorno sobre o investimento) e para a analista (agilidade).

## Defensibilidade (Vantagem Competitiva)

**Hipótese:** o LicitaRadar se protege de concorrentes que copiem as suas funcionalidades pelo **custo de mudança** (*switching cost*) criado pelo uso.

À medida que a PME usa a plataforma, ela acumula três coisas que um concorrente não tem:

- **um perfil calibrado**, ajustado com o tempo até o feed trazer o que interessa;
- **o histórico de acompanhamento**, com os editais disputados, as etapas e os resultados (venceu ou não venceu);
- **o repositório de certidões**, com os arquivos e as validades.

Uma ferramenta que copie a interface começa sem esse histórico e sem esses documentos. Para trocar, a PME teria de recomeçar a calibrar o perfil e carregar todas as certidões de novo.

**Métrica da demonstração:** a hipótese depende de o feed ser relevante desde o início. Por isso, a métrica é a **Precisão dos 10 primeiros resultados** (precisão@10) para dois perfis diferentes no conjunto de referência (*golden set*): dos 10 primeiros editais de cada perfil, quantos são realmente relevantes para ele. O método está na [Estratégia de Testes](../../../../Testes/estrategia_de_testes.md) e no ADR-0008.

## Identificação da Oportunidade e do Problema

O projeto é necessário porque o processo de prospecção atual das PMEs é altamente manual, reativo e ineficiente. Todos os dias, um grande volume de novas oportunidades é publicado no PNCP. O LicitaRadar resolve duas grandes dores operacionais e financeiras que afetam as empresas:

| Dor | Tipo de impacto | O que acontece |
| :--- | :--- | :--- |
| **Perda de oportunidades e de prazos** | Custo de oportunidade | Devido ao volume massivo de dados e ao esforço manual de leitura, editais altamente lucrativos passam despercebidos ou são descobertos quando já não há tempo hábil para montar uma proposta. Os editais escolhidos são controlados em planilhas, e um prazo pode passar despercebido. |
| **Inabilitação por falhas de controle** | Risco operacional | A gestão das certidões de habilitação costuma ser feita de memória ou em planilhas isoladas. Descobrir que um documento está vencido na véspera da entrega resulta em desclassificação imediata no certame. |

A oportunidade de mercado explorada pelo LicitaRadar é transformar essa rotina exaustiva em um processo automatizado e focado em inteligência de dados, garantindo que as empresas vejam primeiro as licitações com maior aderência ao seu perfil.

A figura a seguir apresenta o diagrama de Ishikawa, com as causas organizadas pelos 6Ms e o problema:

![Diagrama de Ishikawa - LicitaRadar](ishikawa.jpg)
<p style="text-align: center;"><em>Figura 1 – Diagrama de Ishikawa do problema (6Ms).</em></p>

---

## Diagrama de Escopo do MVP

O MVP tem cinco jornadas, apoiadas por duas capacidades do sistema: a ingestão diária do PNCP e o cálculo do Score de Aderência. O detalhamento está no [Escopo do MVP](escopo.md).

```mermaid
flowchart LR
    A[LicitaRadar] --> B(MVP: no escopo)
    A --> C(Fora do escopo)
    A --> D(Depois do MVP)

    B --> B1[1. Configurar o perfil]
    B --> B2[2. Feed ranqueado com filtros e detalhe]
    B --> B3[3. Acompanhar edital até o resultado]
    B --> B4[4. Controlar certidões]
    B --> B5[5. Alerta de vencimento na plataforma]
    B -.-> B6[Base: ingestão do PNCP e Score de Aderência]

    D --> D1[Cadastro self-service e convites]
    D --> D2[Recomendação da Analista e painel do Decisor]
    D --> D3[Alertas por e-mail e contador de editais novos]

    C --> C1[Robôs de lance]
    C --> C2[Envio de propostas]
    C --> C3[Leitura de PDFs com OCR ou IA]
    C --> C4[Outros portais além do PNCP]
    C --> C5[Predição de chance de vitória]

    style A fill:#2563eb,stroke:#1d4ed8,color:#fff,stroke-width:2px
    style B fill:#16a34a,stroke:#15803d,color:#fff,stroke-width:2px
    style D fill:#d97706,stroke:#b45309,color:#fff,stroke-width:2px
    style C fill:#dc2626,stroke:#b91c1c,color:#fff,stroke-width:2px
```