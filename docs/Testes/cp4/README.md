# Evidências do CP4: cobertura e JUnit

Resultado de `npm run test:ci` no servidor e no cliente, copiado para cá como pede a issue #89. Os arquivos `junit-servidor.xml` e `junit-cliente.xml` desta pasta são os `reports/junit.xml` de cada pacote.

| Item | Valor |
| --- | --- |
| Data da execução | 30/11/2026 |
| Código | `main` do repositório LicitaRadar no commit `24e9598` (merge do PR #57), mais as mudanças das issues #89 a #91 que ainda não estão na `main` |
| Node | 22 |
| Ambiente | execução local (não é o run do CI) |

> [!IMPORTANT]
> Esta é a medição local de 30/11/2026. Quando as mudanças das issues #89 a #91 entrarem na `main`, baixe os artefatos `testes-server` e `testes-client` do run verde do CI (guardados por 30 dias), substitua os dois XML desta pasta, atualize as tabelas abaixo e troque a linha "Código" pelo commit do run. O resumo do mesmo run aparece na página do workflow, em *Summary*.

## Resumo

### Servidor

| Arquivos | Testes | Falhas | Duração |
|---:|---:|---:|---:|
| 21 | 307 | 0 ✅ | 2.9 s |

| Cobertura | Linhas | Instruções | Ramos | Funções |
|---|---:|---:|---:|---:|
| **Total** | 84.3% (698/828) | 84.7% (905/1068) | 86.2% (616/715) | 78.3% (210/268) |
| `(raiz de src)` | 100.0% | 99.3% | 93.1% | 100.0% |
| `acompanhamento` | 98.9% | 98.3% | 92.6% | 97.0% |
| `certidoes` | 94.4% | 94.4% | 91.4% | 100.0% |
| `dominio` | 100.0% | 97.1% | 95.3% | 100.0% |
| `edital` | 100.0% | 100.0% | 94.1% | 100.0% |
| `feed` | 97.9% | 95.7% | 92.9% | 93.3% |
| `infra` | 26.9% | 30.0% | 18.8% | 33.8% |
| `ingestao` | 100.0% | 98.7% | 92.3% | 94.3% |
| `perfil` | 100.0% | 100.0% | 93.3% | 100.0% |
| `score` | 100.0% | 100.0% | 100.0% | 100.0% |

### Cliente

| Arquivos | Testes | Falhas | Duração |
|---:|---:|---:|---:|
| 20 | 108 | 0 ✅ | 28.3 s |

| Cobertura | Linhas | Instruções | Ramos | Funções |
|---|---:|---:|---:|---:|
| **Total** | 93.0% (739/795) | 91.1% (827/908) | 85.8% (570/664) | 89.3% (324/363) |
| `(raiz de src)` | 100.0% | 100.0% | — | 100.0% |
| `components` | 85.7% | 87.5% | 95.0% | 86.7% |
| `features` | 94.5% | 92.3% | 87.2% | 89.8% |
| `lib` | 85.1% | 83.8% | 70.8% | 87.8% |
| `routes` | 90.5% | 90.9% | 81.8% | 85.7% |
| `services` | 96.5% | 93.9% | 86.5% | 88.9% |

Os limites que o CI exige (o job falha abaixo deles):

| Pacote | Global | Por área |
| --- | --- | --- |
| Servidor (`server/vitest.config.ts`) | 60% em linhas, instruções, ramos e funções | 80% em `src/dominio`, `src/score`, `src/feed`, `src/certidoes`, `src/acompanhamento` e `src/ingestao` |
| Cliente (`client/vite.config.ts`) | 60% | 80% de linhas, instruções e funções em `src/lib` e `src/features` (os ramos de `src/lib` ficam em cerca de 70%, por isso não entram) |

A pasta `src/infra` (adaptadores do Firestore) aparece baixa porque os testes unitários usam repositórios em memória. Ela é exercitada pelo `npm run test:int`, que roda no emulador e fica fora desta medição.

## Como reproduzir

```bash
cd server && npm ci && npm run test:ci     # reports/junit.xml e coverage/
cd client && npm ci && npm run test:ci     # reports/junit.xml e coverage/
node scripts/resumo-testes.mjs server Servidor   # o mesmo resumo que o CI escreve no job summary
```
