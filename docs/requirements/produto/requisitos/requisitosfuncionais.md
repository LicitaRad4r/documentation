# Requisitos Funcionais do Produto (MVP)

Os Requisitos Funcionais (RF) definem as funcionalidades e os comportamentos essenciais que o LicitaRadar deve ter para entregar valor às nossas Personas principais (o Decisor e a Analista).

Para garantir o foco do Produto Mínimo Viável (MVP), os requisitos foram divididos em cinco módulos estratégicos, priorizando a descoberta de editais, o acompanhamento até o resultado e a conformidade documental em detrimento de automações de lances. Os requisitos marcados como **(Depois do MVP)** ficam fora do [Escopo do MVP](../negocio/visao/escopo.md), mas continuam registrados aqui.

---

## Módulo 1: Gestão de Acessos e Hierarquia
Garante a segurança dos dados da empresa e a separação de responsabilidades.

*   **RF01 - Autenticação de Usuários:** O sistema deve permitir o login com e-mail e senha e encerrar a sessão depois de 4 horas sem atividade. No MVP, as empresas e os usuários são criados por script de seed; o cadastro da empresa e a tela própria de recuperação de senha ficam para depois do MVP.
*   **RF02 - Gestão de Convites (Depois do MVP):** O sistema deve permitir que um usuário com o perfil "Decisor" convide por e-mail um usuário com o perfil "Analista" para a sua empresa.
*   **RF03 - Restrição de Acessos Sensíveis:** O sistema deve bloquear o acesso do perfil "Analista" às certidões da empresa (o menu não aparece e a API recusa o acesso) e impedir que qualquer usuário acesse dados de outra empresa.

---

## Módulo 2: Motor de Busca e Triagem (Integração PNCP)
Focado em otimizar o tempo operacional na procura de oportunidades.

*   **RF04 - Feed de Oportunidades:** O sistema deve exibir uma lista paginada de editais com recebimento de propostas aberto, coletados todos os dias do Portal Nacional de Contratações Públicas (PNCP) sem duplicação, com o detalhe de cada edital e o link para o original no PNCP.
*   **RF05 - Filtros Dinâmicos:** O sistema deve permitir filtrar os editais por palavra-chave no objeto, UF, município, modalidade, valor estimado, prazo e data de publicação, mantendo a ordenação pelo Score.
*   **RF06 - Score de Aderência:** O sistema deve calcular e exibir uma pontuação de compatibilidade (Score de 0 a 100, classificada em Alta, Média ou Baixa) para cada edital, com base no perfil configurado pela empresa (termos, UFs, modalidades, faixa de valor e prazo mínimo), e descartar os editais fora do perfil.
*   **RF07 - Sinalização de Oportunidades (Depois do MVP):** O sistema deve permitir que o perfil "Analista" marque um edital específico como "Recomendado", encaminhando-o para a fila de visualização do "Decisor".

---

## Módulo 3: Gestão Documental e Conformidade
Focado em mitigar o risco de inabilitação por perda de prazos de documentos.

*   **RF08 - Repositório de Certidões:** O sistema deve permitir que o perfil "Decisor" envie e renove certidões em formato PDF, JPG ou PNG, com até 5 MB.
*   **RF09 - Registro de Validade:** O sistema deve exigir a data de validade de cada certidão enviada; na renovação, a nova validade deve ser posterior à atual.
*   **RF10 - Alerta de Vencimento:** O sistema deve exibir em cada certidão um alerta visual de status: Vencida, Urgente (até 15 dias), Atenção (de 16 a 30 dias) ou Em dia. O aviso por e-mail fica para depois do MVP.

---

## Módulo 4: Fluxo de Decisão (Depois do MVP)
Focado na tomada de decisão ágil pela gestão. No MVP, foi substituído pelo acompanhamento de editais (Módulo 5).

*   **RF11 - Dashboard de Decisão:** O sistema deve apresentar ao perfil "Decisor" um painel consolidado exclusivamente com os editais previamente recomendados pela "Analista".
*   **RF12 - Aprovação e Descarte:** O sistema deve permitir que o "Decisor" altere o estado de um edital recomendado para "Aprovado para Disputa" (iniciando o processo legal externo) ou "Descartado" (removendo a oportunidade do funil).

---

## Módulo 5: Acompanhamento de Editais
Focado em evitar a perda de prazo dos editais que a empresa decidiu disputar.

*   **RF13 - Acompanhamento de Editais:** O sistema deve permitir que o "Decisor" e a "Analista" acompanhem um edital pelas etapas Interessado, Preparando, Enviado e Resultado, uma etapa por vez, destacando os prazos próximos (até 3 dias) e encerrados e registrando no Resultado se a empresa venceu ou não.