## Requisitos Não Funcionais (RNF)

Enquanto os Requisitos Funcionais descrevem *o que* o sistema faz, os Requisitos Não Funcionais (RNF) definem *como* o sistema se comporta, estabelecendo as métricas de qualidade, segurança e desempenho. A infraestrutura segue o Plano Custo Zero (ADR-0001), e as metas numéricas seguem o Checkpoint 4 do Caderno B2B.

### Desempenho e Escalabilidade
*   **RNF01 - Disponibilidade da API:** O *backend* deve rodar em contêiner no Render (plano gratuito), mantido ativo pelo monitoramento do UptimeRobot a cada 5 minutos. Depois de um reinício ou de uma publicação, a primeira resposta pode levar até cerca de 1 minuto.
*   **RNF02 - Entrega de Conteúdo:** O *frontend* deve ser distribuído pelo Firebase Hosting e atingir nota mínima de 90 no Lighthouse em Performance, Acessibilidade, Boas práticas e SEO.
*   **RNF03 - Eficiência de Processamento:** O *backend*, construído com o *framework* Fastify, deve responder com p95 de até 800 ms nas leituras e de até 1,5 s nas escritas.

### Segurança e Conformidade
*   **RNF04 - Proteção de Credenciais:** As chaves de API, variáveis de ambiente e credenciais devem ficar apenas nos segredos do GitHub Actions e nas variáveis de ambiente do Render, nunca no repositório. O CI deve varrer cada *pull request* em busca de segredos (gitleaks).
*   **RNF05 - Validação de Dados:** O sistema deve validar todos os dados recebidos (requisições da API e *payloads* do PNCP) com a biblioteca Zod, respondendo `400` com o campo inválido.
*   **RNF06 - Isolamento de Dados:** O sistema deve garantir que usuários de uma empresa (PME) não acessem dados de outra. A empresa e o papel vêm somente do token, o navegador não acessa o Firestore diretamente (Security Rules *deny-all*) e a autorização deve ser testada em 100% das rotas.
*   **RNF13 - Vulnerabilidades:** O sistema não deve ter vulnerabilidades críticas ou altas sem exceção registrada, conferidas no CI por `npm audit` (*frontend* e *backend*) e Trivy (imagem da API).
*   **RNF14 - Proteção de Dados Pessoais (LGPD):** O sistema deve guardar apenas os dados pessoais necessários (nome, cargo e e-mail corporativo) e eliminá-los em até 30 dias após o cancelamento da empresa.

### Usabilidade e Interface
*   **RNF07 - Responsividade:** A interface deve adaptar-se a diferentes tamanhos de tela (computadores, *tablets* e *smartphones*), utilizando o *framework* Tailwind CSS, e ser navegável pelo teclado, com rótulos em todos os campos e status que não dependam só de cor.
*   **RNF08 - Tipagem Estática:** Todo o código fonte da aplicação (tanto *frontend* em React quanto *backend* em Node.js) deve ser escrito em TypeScript para minimizar erros em tempo de execução e melhorar a experiência de desenvolvimento.

### Manutenibilidade e Qualidade de Software
*   **RNF09 - Automação de Entregas (CI/CD):** O sistema deve possuir *pipelines* de Integração e Entrega Contínuas no GitHub Actions, em que o *lint* bloqueia o *build*, o *build* bloqueia os testes e qualquer falha bloqueia o *deploy* no Firebase Hosting e no Render. Cada *pull request* gera um *preview* do *frontend*, e cada *deploy* é seguido de um *smoke test*.
*   **RNF10 - Cobertura de Testes Unitários:** A lógica de negócio e os componentes devem ser cobertos por testes automatizados com o Vitest, com cobertura mínima de 80% nos módulos de domínio e de 60% no geral.
*   **RNF11 - Testes Ponta-a-Ponta (E2E):** Os fluxos principais dos usuários na interface devem ser validados através de testes automatizados utilizando o Playwright.
*   **RNF12 - Simulação Local:** A equipe deve ser capaz de rodar o ambiente sem custos na nuvem, utilizando Docker Compose para a API, o *frontend* e os emuladores do Firebase (Auth e Firestore), com dados de *seed* reproduzíveis.

### Operação e Custo
*   **RNF15 - Custo Zero:** O projeto deve usar apenas planos gratuitos, sem cartão de crédito cadastrado, mantendo o uso de cada cota gratuita abaixo de 60%.
*   **RNF16 - Observabilidade:** A API deve expor `/healthz` e `/readyz`, registrar logs em JSON com requestId, rota, status e latência, e alertar a equipe quando ficar indisponível ou quando a ingestão do PNCP falhar.
*   **RNF17 - Recuperação:** A equipe deve conseguir voltar o *frontend* e a API para a versão anterior (*rollback*) e exportar manualmente os dados do Firestore que não podem ser reconstruídos.