# Banco de Dados

Os registros da aplicação ficam no **Cloud Firestore** e os arquivos das certidões no **Supabase Storage**, os dois acessados só pela API. A identidade fica no Firebase Auth.

## Coleções do Firestore

| Coleção | ID do documento | Escopo | Conteúdo | Escrita | Leitura |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `empresas` | gerado pelo Firestore | uma por empresa | `perfil` (ufs, termosChave, segmentos, modalidades, valorMinimo, valorMaximo, prazoMinimoDiasUteis) e `criadaEm` | `PUT /v1/perfil` | API e ingestão |
| `editais` | número de controle do PNCP, com `/` e caracteres especiais trocados por `-` | **global** (compartilhado por todas as empresas) | objeto, descrição, órgão, UF, município, modalidade, segmento, valor estimado, publicação e prazo (`dataLimite`) | ingestão | API (feed) |
| `scores` | `{empresaId}_{editalId}` | por empresa (campo `empresaId`) | `empresaId`, `editalId`, `nota`, `faixa` | ingestão e `PUT /v1/perfil` (recálculo) | API (feed e detalhe) |
| `acompanhamentos` | determinístico a partir de empresa e edital (acompanhar de novo não duplica) | por empresa (campo `empresaId`) | `editalId`, `etapa`, `fase` (inicial ou final), `resultado`, cópia de título, órgão, UF e prazo (`prazoEm`), datas de criação e atualização | API (`/v1/acompanhamentos`) | API |
| `certidoes` | gerado na criação | por empresa (campo `empresaId`) | nome, validade (`AAAA-MM-DD`), arquivo ativo (chave, tipo, tamanho) e lista `anteriores` | API (envio e renovação) | API |

```mermaid
erDiagram
    EMPRESA ||--o{ SCORE : "recebe"
    EDITAL ||--o{ SCORE : "é pontuado em"
    EMPRESA ||--o{ CERTIDAO : "possui"
    EMPRESA ||--o{ ACOMPANHAMENTO : "acompanha"
    EDITAL ||--o{ ACOMPANHAMENTO : "é acompanhado em"
    EMPRESA {
        string id
        object perfil
    }
    EDITAL {
        string id "número de controle do PNCP"
        string objeto
        string uf
        string modalidade
        number valorEstimado
        datetime dataLimite
    }
    SCORE {
        string id "empresaId_editalId"
        int nota
        string faixa
    }
    CERTIDAO {
        string id
        string nome
        date validade
        object arquivo
        array anteriores
    }
    ACOMPANHAMENTO {
        string id
        string editalId
        string etapa
        string fase
        string resultado
        number prazoEm
    }
```

Os relacionamentos são lógicos (o Firestore não impõe integridade referencial): o feed cruza `scores` com `editais` em memória, ignora score cujo edital não existe mais e descarta edital com prazo encerrado. O acompanhamento guarda uma cópia dos dados do edital, então continua aparecendo mesmo depois que o edital sai do feed.

**Índices compostos** (`firestore.indexes.json`): três em `acompanhamentos`, por `empresaId` + `prazoEm`, `empresaId` + `fase` + `prazoEm` e `empresaId` + `etapa` + `prazoEm`, que sustentam a listagem ordenada pelo prazo e o quadro por etapa. Os dados que entram nas coleções passam antes pelos schemas Zod descritos em [Backend](backend.md#validacao-com-zod).

## Identidade e Claims

O Firebase Auth guarda os usuários. A empresa e o papel viajam como *custom claims* do ID token:

| Claim | Valores | Quem grava |
| :--- | :--- | :--- |
| `empresaId` | id do documento em `empresas` (a API também aceita `orgId` como sinônimo) | a API, no primeiro `PUT /v1/perfil` |
| `role` | `decisor` ou `analista` | a API (quem cria a empresa vira `decisor`) |

Depois de gravar os *claims*, o cliente precisa renovar o token (`getIdToken(true)`). Ainda não há rota para convidar um segundo usuário ou mudar papéis; os usuários `analista` existem hoje só pelo *seed*.

## Regras de Segurança e Isolamento

`firestore.rules` nega leitura e escrita a qualquer cliente (`allow read, write: if false`). A API usa o Admin SDK, que **ignora** as Security Rules, portanto **o isolamento entre empresas é feito no código da API**: o `empresaId` vem do token e as consultas de `scores`, `acompanhamentos` e `certidoes` sempre filtram por ele. O teste `tests/integration/firestore-deny.all.test.ts` confirma o `deny-all` contra o emulador.

## Arquivos de Certidão

A chave do arquivo é `certidoes/{empresaId}/{certidaoId}/{timestamp}.{pdf|jpg|png}` (na renovação, com um trecho de UUID depois do *timestamp*). O registro no Firestore guarda só a chave, o tipo e o tamanho. Renovações **não apagam** o arquivo anterior: ele passa para `anteriores`.

| Ambiente | Onde fica o arquivo |
| :--- | :--- |
| Produção | *Bucket* **privado** `certidoes` do Supabase Storage, plano gratuito (ADR-0014). A API grava pela API REST do Supabase com a chave de serviço, que fica só no servidor; o navegador nunca fala com o *bucket*. Um arquivo nunca é sobrescrito. |
| Local | Disco, na pasta `ARQUIVOS_DIR` (padrão `./.arquivos`, ignorada pelo Git), quando `SUPABASE_URL` não está definida. |

Ainda não há rota de download dos arquivos.

## Dados de Demonstração

`npm run seed` (com o emulador no ar) cria duas empresas com perfis diferentes, três usuários com *claims* (`decisor.a@`, `analista.a@` e `decisor.b@licitaradar.local`), o conjunto *golden* de editais, os scores de cada par empresa × edital e as certidões. `npm run ingest -- --fonte=fixtures` carrega editais de demonstração pelo caminho real da ingestão, sem internet. O `seed` só roda no emulador; o `ingest` recusa gravar fora dele sem `INGEST_PERMITIR_ESCRITA_REAL=true`.

Para a produção existe o `npm run seed:prod`, que cria as mesmas duas empresas, os usuários de teste e os dados *golden* no projeto Firebase real, para o *smoke test* e os testes de autorização contra a API publicada. A senha dos usuários e a conta de serviço vêm só de variáveis do terminal, a execução exige `SEED_PROD_CONFIRMO=sim` e o script recusa rodar se houver variáveis de emulador.

## Cotas do Firestore (plano Spark)

Pelo ADR-0005, o plano Spark do Firestore permite 50 mil leituras, 20 mil escritas e 20 mil exclusões por dia, e 1 GiB de armazenamento. Ao esgotar uma cota, o Firestore recusa as operações até o dia seguinte. Os limites do Supabase Storage no plano gratuito estão no ADR-0014.