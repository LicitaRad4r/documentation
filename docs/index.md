# LicitaRadar

## A oportunidade certa, antes do prazo.

O **LicitaRadar** ajuda pequenas e médias empresas a participar de licitações públicas. Ele lê os editais do PNCP todos os dias, ordena as oportunidades pelo perfil de cada empresa, acompanha cada edital até o resultado e avisa quando uma certidão está para vencer.

[Abrir o produto](https://licitaradar-13047.web.app){ .md-button .md-button--primary }
[Repositório de código](https://github.com/LicitaRad4r/LicitaRadar){ .md-button }

!!! info "Primeiro acesso"
    A API roda no plano gratuito do Render. Se ela estiver parada, a primeira tela pode levar até 1 minuto para carregar.

## O que o produto faz

| Jornada | O que a empresa consegue fazer |
| --- | --- |
| Triagem | Montar o perfil (termos, UFs, faixa de valor) e ver um feed de editais ordenado por um score de aderência |
| Busca e filtros | Procurar por palavra e filtrar por UF e modalidade |
| Acompanhamento | Levar um edital por Interessado → Preparando → Enviado → Resultado, com aviso de prazo próximo |
| Certidões | Guardar as certidões com validade e ver quais estão vencidas ou perto de vencer |

Cada empresa só vê os próprios dados, e há dois papéis: **Decisor** e **Analista**. Detalhes em [Jornadas](requirements/produto/jornadas.md) e [Personas](requirements/produto/negocio/visao/personas.md).

## Sobre o projeto

Projeto de extensão da Universidade de Brasília (FCTE), no **AI Lab Makers, ciclo B2B** (04/10 a 05/12/2026), com os professores **Nilton Correia** e **Fabrício Ataides**.

O projeto segue o **Plano Custo Zero**: todos os serviços estão em planos gratuitos, sem cartão cadastrado (ver [FinOps](architecture/finops/README.md)).

## Equipe

<div class="equipe">

  <div class="membro">
    <img src="https://github.com/mariajulia-senaa.png?size=200" alt="Foto de Maria Júlia Sena">
    <p class="membro-nome">Maria Júlia Sena</p>
    <p class="membro-papel">Product Owner</p>
    <a class="membro-gh" href="https://github.com/mariajulia-senaa">@mariajulia-senaa</a>
  </div>
  <div class="membro">
    <img src="https://github.com/lianeiv.png?size=200" alt="Foto de Júlia Neiva Lima">
    <p class="membro-nome">Júlia Neiva Lima</p>
    <p class="membro-papel">Tech Lead</p>
    <a class="membro-gh" href="https://github.com/lianeiv">@lianeiv</a>
  </div>
  <div class="membro">
    <img src="https://github.com/LuisFelipe311.png?size=200" alt="Foto de Luis Felipe">
    <p class="membro-nome">Luis Felipe</p>
    <p class="membro-papel">Back-End</p>
    <a class="membro-gh" href="https://github.com/LuisFelipe311">@LuisFelipe311</a>
  </div>
  <div class="membro">
    <img src="https://github.com/jpnunes2210.png?size=200" alt="Foto de João Paulo Nunes">
    <p class="membro-nome">João Paulo Nunes</p>
    <p class="membro-papel">Front-End</p>
    <a class="membro-gh" href="https://github.com/jpnunes2210">@jpnunes2210</a>
  </div>
  <div class="membro">
    <img src="https://github.com/kauantarchetti.png?size=200" alt="Foto de Kauan Tarchetti">
    <p class="membro-nome">Kauan Tarchetti</p>
    <p class="membro-papel">QA</p>
    <a class="membro-gh" href="https://github.com/kauantarchetti">@kauantarchetti</a>
  </div>
  <div class="membro">
    <img src="https://github.com/GGdornelas.png?size=200" alt="Foto de Giovanni Dornelas">
    <p class="membro-nome">Giovanni Dornelas</p>
    <p class="membro-papel">DevOps</p>
    <a class="membro-gh" href="https://github.com/GGdornelas">@GGdornelas</a>
  </div>

</div>

## Por onde começar

| Quero… | Vá para |
| --- | --- |
| Entender o problema e o MVP | [Visão geral](requirements/produto/negocio/visao/visao_geral.md) e [Escopo do MVP](requirements/produto/negocio/visao/escopo.md) |
| Ver o que foi pedido e o que está pronto | [Histórias de usuário](backlog/historias.md) e [Matriz de rastreabilidade](Testes/matriz-rastreabilidade.md) |
| Entender como o sistema foi construído | [Arquitetura](architecture/Arquitetura.md) e [Decisões técnicas (ADRs)](architecture/decisoes_tecnicas.md) |
| Ver como testamos | [Estratégia de testes](Testes/estrategia_de_testes.md) |
| Rodar o projeto no computador | [Como rodar localmente](gestao_metodologia/como-rodar.md) |
| Acompanhar o andamento | [Cronograma](gestao_metodologia/Cronograma.md) e [Revisões do backlog](backlog/revisoes-backlog.md) |
