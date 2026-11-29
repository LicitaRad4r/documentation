# Escopo e Impacto da Solução

## Características do MVP (As 5 Jornadas)

O Produto Mínimo Viável (MVP) do LicitaRadar está organizado em cinco jornadas centrais de alto valor para o utilizador. Duas capacidades técnicas sustentam estas jornadas: a **Ingestão/normalização do PNCP** (coleta periódica e idempotente dos dados do portal do governo) e o **Cálculo do Score de Aderência** (algoritmo determinístico que cruza o perfil da empresa com os editais disponíveis).

1. **Configurar o perfil:** A empresa define os termos-chave, UFs, modalidades e a faixa de valor, que alimentam o motor de ranqueamento.
2. **Explorar o feed ranqueado:** Apresentação das licitações ordenadas da maior para a menor relevância, poupando horas de triagem manual através da leitura exaustiva de diários oficiais.
3. **Acompanhar editais:** Registo e acompanhamento das etapas de preparação de cada edital de interesse, até ao limite do prazo legal.
4. **Controlar certidões:** Monitorização do prazo de validade das certidões de habilitação, classificando-as visualmente (válidas, a vencer ou vencidas).
5. **Receber alertas de vencimento:** Dentro da plataforma, cada certidão recebe um selo calculado a cada consulta: **Vencida** (validade já passou), **Urgente** (0 a 15 dias), **Atenção** (16 a 30 dias) ou **Em dia** (31 dias ou mais). No MVP não há aviso por e-mail ou push, nem alerta de editais novos.

---

## Fora do Escopo do MVP

Para manter o foco e entregar com qualidade dentro do ciclo ágil atual (Checkpoints 1 a 4), os seguintes itens **não** fazem parte do MVP:

*   Envio direto de propostas através da plataforma.
*   Automação e robôs de lances (disputa de pregões).
*   OCR ou Inteligência Artificial aplicada à leitura em massa de PDFs de editais.
*   Integração com outros portais além do Portal Nacional de Contratações Públicas (PNCP).
*   Predição de chance de vitória (o Score mede aderência ao perfil, não probabilidade de ganhar).
*   Alertas por e-mail ou push e alerta de editais novos (contador de editais novos, US21): ficam para depois do MVP.

---

## Impacto da Solução no Cliente

A implementação do LicitaRadar traz uma transformação direta nos resultados operacionais e financeiros das PMEs clientes, substituindo um modelo de prospeção reativo por uma abordagem proativa e orientada por dados.

### 1. Eficiência Comercial e Aumento de ROI
Analistas de licitações, que antes gastavam horas na leitura exaustiva de PDFs extensos e na configuração repetitiva de filtros em portais lentos, poderão redirecionar o foco para a elaboração de propostas mais refinadas e competitivas. Ao mesmo tempo, a priorização inteligente do Score de Aderência aumenta o Retorno sobre o Investimento (ROI), pois os decisores comerciais concentram recursos e energia nos editais com maior aderência ao perfil da empresa.

### 2. Segurança Operacional e Mitigação de Riscos
O controlo de prazos das certidões de habilitação, centralizado e automatizado pela plataforma, elimina a dependência de planilhas isoladas e da memória humana. Esta monitorização contínua protege a empresa contra desclassificações inesperadas, assegurando que nenhum esforço comercial ou oportunidade já garantida seja desperdiçado por falhas burocráticas de última hora.