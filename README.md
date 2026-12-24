<p align="center">
  <img src="assets/hero.svg" width="100%" alt="MCP ROTA v0.6.3: workflows, skills e régua de qualidade da ROTA para qualquer agente">
</p>

# MCP ROTA

O MCP ROTA é um especialista em factories que monetizam creators e editores em massa: valida formatos, do vídeo curto ao longo, e ajusta complexidade e acabamento à expertise de quem usa. Ele reúne os workflows, as skills e a régua de qualidade da [ROTA](https://rotasaas.com) num contrato só, que Claude, Codex e qualquer agente MCP conseguem ler.

- **Contrato de início:** cada sessão começa com as regras que valem para aquele projeto e tarefa, em cerca de 3 mil tokens, sem reler arquivos.
- **Régua com origem:** toda regra traz um nível de verificabilidade. V3 é veredito literal, V2 é medida. Regra viva é padrão observado, não lei.
- **Casos reais:** só entra o que foi aprovado, com a frase literal de quem aprovou.
- **Esforço por tarefa:** uma tabela de roteamento diz quanto raciocínio cada tipo de trabalho pede. Piso médio; código começa em médio e sobe só quando falha; trabalho criativo de régua alta e risco (segurança, apagar, dinheiro, produção) ficam em high. Tema citado sem pedido de trabalho não sobe o esforço.
- **Dois harness ligados:** o de cada pessoa, em que a palavra dela vale na hora, e o multiplayer, em que só vira padrão para todos o que se repete entre pessoas diferentes, com consentimento e sem identificar ninguém.
- **Três portas, um contrato:** a CLI `rota`, o servidor MCP e as skills leem os mesmos dados.

## Estado em 24/12/2026

| O quê | Como está |
|---|---|
| Servidor | versão 0.6.3, de 23/12/2026, no ar em `https://mcp.rotasaas.com/mcp` ([saúde](https://mcp.rotasaas.com/saude)) |
| Banco | migrações em dia, conferidas pela página de saúde em 24/12/2026 |
| Canal da equipe | 22 ferramentas, com login |
| Canal comercial | servidor próprio e fechado; ainda não abriu ao público |
| Plugin `rota` | 0.4.0 |
| Plugin `rota-esforco` | 0.1.6 |
| Diretório de conectores do Claude | enviado em 16/11/2026, em revisão |

## Conectar (time ROTA)

1. Claude > **Settings > Connectors > Add > Custom connector**.
2. URL: `https://mcp.rotasaas.com/mcp`.
3. **Entrar com o Google da ROTA** e **Permitir**.

No Claude Code:

```
claude mcp add --transport http rota https://mcp.rotasaas.com/mcp
```

No Codex (desde 12/12/2026):

```
codex mcp add rota --url https://mcp.rotasaas.com/mcp
codex mcp login rota
```

Primeira chamada de toda sessão: `rota_inicio` com `pessoa`, `projeto` e `pedido`, o pedido nas palavras de quem trabalha (ex.: `projeto: 016`, `pedido: animar a abertura no After`). O contrato diz em qual workflow o pedido caiu e com que confiança. `tarefa` só quando o id do catálogo for conhecido (ex.: `motion`). No Claude Code, `rota_inicio` vem sempre carregada; as demais ferramentas carregam sob demanda.

**Plugin opcional para o Claude Code**, que mostra o ícone da ROTA em cada chamada:

```
/plugin install rota --marketplace rota-scale/mcp-rota
```

## Plugin de esforço (público)

O plugin `rota-esforco` escolhe sozinho o esforço de raciocínio de cada mensagem e mostra, acima da caixa do chat, uma faixa animada de jogo de pixel com o nível, o contexto e o gasto da sessão. Funciona para qualquer pessoa, sem conta da ROTA:

```
/plugin install rota-esforco --marketplace rota-scale/mcp-rota
```

O MCP ROTA, com a tabela completa e os workflows, abre só para quem tem acesso à conta da ROTA. Detalhes em [`plugin-esforco/README.md`](plugin-esforco/README.md).

## Ferramentas

As ferramentas de consulta são só leitura e vêm marcadas com `readOnlyHint` e título. As que gravam são `rota_veredito` e, desde a 0.6.0, `rota_memoria`; as duas só aparecem para o time (abaixo da tabela).

| Ferramenta | O que devolve |
|---|---|
| `rota_inicio` | com pessoa, projeto e pedido (ou tarefa), o contrato de início: o workflow do catálogo em que o pedido caiu e a confiança, sem chamada de modelo, a régua da pessoa, regras confirmadas (V2+) das áreas da tarefa, sem duplicata, skills, progresso, últimos vereditos, o que já foi reprovado, o esforço sugerido e, quando a tarefa tem conector próprio (3D, por exemplo), o conector com estado e como conferir. Sem parâmetros, o briefing geral |
| `rota_regua` | régua por área, filtrada por estado e etapa (`secao`), compacta e paginada |
| `rota_rotear` | esforço e modelo sugeridos para uma mensagem ou tarefa, com o motivo e a fonte |
| `rota_caso` | casos aprovados: veredito literal, o que funcionou e as etapas |
| `rota_templates` · `rota_matriz` | templates de workflow e skill, e o que já tem prova por meio. Desde a 0.6.2, `rota_templates` também lista as fichas de factory: receitas para ganhar com um formato, cada uma com níveis, conferência, medida e o estado calculado (hipótese, em teste ou validada) |
| `rota_skills` | catálogo de skills resumido, ou o `SKILL.md` de uma. Desde a 0.6.1, com `nome` lista os arquivos de apoio da skill e, com `arquivo`, entrega o texto, para quem só tem o conector |
| `rota_biblioteca` | motions aprovados, resumidos por padrão; o id traz a ficha inteira |
| `rota_referencias` | imagens de referência: contagem por grupo, ou 30 por página com `tema` |
| `rota_buscar` · `rota_prompt` | busca no acervo e prompts aprovados. No canal interno do time, uma pergunta inteira em `rota_buscar` devolve também o índice dos vereditos: as tags que a pergunta acende, vereditos e regras por palavra e tag, e o que os cerca a um passo (projeto, etapa, técnica, ferramenta). Desde 17/12/2026, com login de pessoa, a busca também acha por sentido (vetor da pergunta, junto da palavra e da tag); se a busca por sentido falhar, volta sozinha à busca por palavra |
| `rota_capacidades` · `rota_projetos` · `rota_conectores` | ferramentas do time com data de checagem, projetos ativos e conectores |

`rota_veredito` grava o veredito literal e roda pelo conector para o time. Ficou fora do ar de 02 a 06/12/2026, porque a migração do banco não tinha sido aplicada, e voltou em 06/12/2026; hoje a página de saúde confere o banco e a migração roda no merge. O autor vem do login (nunca de um argumento), a linha entra numa caixa só de acréscimo, com limite por hora e sem duplicar a mesma frase no mesmo dia, e o veredito só vira regra depois da revisão diária. Desde a 0.4.0 aceita, opcionais, a etapa do trabalho ("animação" e "animation" valem como `motion`) e o tamanho da mostra, e a classificação do veredito roda depois da resposta. Quando uma sessão grava com o login de uma pessoa, o campo opcional `agente` registra qual agente escreveu o texto; `agente` nulo ou vazio conta como sem agente, e o autor continua vindo do login. Vem marcada como escrita não destrutiva (`readOnlyHint: false`, `destructiveHint: false`). Desde 20/12/2026, a etapa segue o vocabulário de etapas do time: o nome falado vira o nome canônico e, quando a etapa não existe, o erro sugere as parecidas; o limite por hora é contado por conta, na mesma transação da gravação. Assinante e token sem pessoa não veem nem executam a ferramenta.

Desde a 0.6.0, `rota_inicio` e `rota_regua` trazem `sua_palavra`: o que a pessoa do login já disse sobre o pedido, primeiro o que trata do assunto e depois o mais recente. O projeto pode ser dito como a pessoa fala ("Projeto 001", "#001", "reel 016"). Pedido de legenda leva as regras de legenda, pedido de trilha as de trilha; `rota_regua` com uma seção que mora em outra área diz onde ela está. Argumento com nome errado volta com aviso e a lista do que a ferramenta aceita. O `rota_veredito` aceita `feedback` por item entregue (`ajudou:` ou `nao_ajudou:` com o id). Desde a 0.6.2 aceita também o campo opcional `apoia`, com os ids das regras que o veredito reforça, sem mudar o estado delas; e a ficha de técnica preenchida com erro fica de fora, com aviso, sem derrubar o veredito.

`rota_memoria` é a memória compartilhada no servidor: um fato durável gravado num computador é lido no outro. Escopo pessoal (padrão), projeto ou equipe; só quem gravou muda ou apaga; recusa segredo, e-mail e caminho de computador. Desde a 0.6.3: validade opcional (o fato vencido sai do contrato e da busca, sem ser apagado); quem lê uma memória de projeto ou equipe pode marcar `vencida` ou `errada`, e o aviso aparece com o nome de quem marcou; cada versão guarda a origem declarada (pessoa, agente, ferramenta ou desconhecida); e a passagem de trabalho, em que uma sessão deixa objetivo, feito, falta e evidência e uma única sessão assume, pessoal por padrão e com validade de 14 dias. No `rota_inicio`, a memória longa demais é pulada e as seguintes entram.

O canal interno do time tem mais seis ferramentas, que não aparecem para assinantes: consentimento de dados (só leitura), pacote e portão de prompt de imagem (não geram nada), pedido de geração pela Higgsfield (confere perfil, workspace, pessoa e custo, e não gera nem aprova), papers que sustentam a régua e as decisões, e `rota_tecnica`, o registro de técnicas com o que deu certo, o que evitar e a margem de acerto. Nenhuma delas gera mídia.

## Login e segurança

- **OAuth 2.1 com PKCE:** só contas Google do domínio da ROTA entram, e o token vale só para este servidor.
- **Clientes:** só os do Claude, do Claude Code, do Codex e, desde 17/12/2026, do ChatGPT, cada um pela URL exata do seu Client ID Metadata Document; o aplicativo novo entra só por decisão registrada e com teste. A lista diz qual aplicativo pode pedir o login, não quem entra. Não há registro dinâmico nem token de máquina sem usuário. Desde 20/12/2026, as rotas de autorização, consentimento e token só atendem aplicativo dessa lista, e quem sai da lista de contas não recebe token novo, nem na renovação.
- **Validação do emissor:** o servidor responde com `iss` (RFC 9207).
- **Páginas de login:** conta de fora da ROTA volta para a página de entrada com uma mensagem fixa, em vez de um erro cru; as páginas saem com CSP e HSTS.
- **Protocolo:** o `initialize` só devolve uma revisão do MCP que o servidor suporta (revisão desconhecida recebe a mais nova), e lote JSON-RPC é atendido do mesmo jeito em todos os canais, com teto de 20 mensagens.
- **Dados:** ficam no Postgres da ROTA. Nenhuma ferramenta gera mídia, move dinheiro ou chama API paga.
- **Páginas públicas:** [documentação](https://mcp.rotasaas.com/docs) · [privacidade](https://mcp.rotasaas.com/privacidade) · [saúde](https://mcp.rotasaas.com/saude), que também confere o esquema do banco (tabelas, visões e permissões) e responde 503 se faltar uma migração.
- **Suporte:** rota@rotasaas.com.

## Diretório de conectores do Claude

Enviado em 16/11/2026 como **MCP ROTA**, em revisão pela Anthropic. A ficha vai aparecer no catálogo, mas o login continua restrito ao time da ROTA.

## Versões

| Versão | Data | O que mudou |
|---|---|---|
| 0.6.3 | 23/12/2026 | memória compartilhada com validade, marcação de `vencida` ou `errada`, origem declarada e passagem de trabalho entre sessões; `rota instalar --cliente <c> --aplicar` prepara a pasta do projeto (ganchos, bloco de instruções e skills de memória), conferindo antes de gravar; depois de compactar, Claude Code e Codex recebem de volta os primeiros e os últimos pedidos da pessoa, lidos no próprio computador; memória longa não barra mais as seguintes no `rota_inicio`; medida local de uso da memória, só números e sem rede |
| 0.6.2 | 23/12/2026 | `rota_veredito` ganha o campo opcional `apoia`, com as regras que o veredito reforça; ficha de técnica com erro não derruba mais o veredito; fichas de factory no `rota_templates`, com estado calculado (hipótese, em teste ou validada com 3 pessoas ou mais); o teste de fumaça de produção espera a migração do banco |
| 0.6.1 | 23/12/2026 | gatilho de registro no fim da resposta no Claude Code e no Codex, com leitura local; ponte do perfil de cada pessoa para o padrão de todos, só com consentimento, lista fechada e 3 pessoas diferentes ou mais, valendo quando o servidor do assinante abrir; busca do índice corrigida, sem estourar o tempo; regra derrubada não trava a que a substitui; `rota_skills` entrega os arquivos de apoio da skill; sonda de hora em hora confere produção e abre aviso depois de duas falhas seguidas; argumento com nome errado volta com sugestão nos dois canais |
| 0.6.0 | 23/12/2026 | o MCP ROTA passa a se apresentar como especialista em factories que monetizam creators e editores em massa; `rota_memoria`, memória compartilhada que vale em qualquer computador; `sua_palavra` em `rota_inicio` e `rota_regua`, com fila automática de triagem dos vereditos, sem leitura manual; o contrato traz as regras do que foi pedido; projeto dito como a pessoa fala; `rota_veredito` aceita `feedback` por item; argumento com nome ou tipo errado volta com aviso; canal comercial com servidor próprio e fechado, 6 ferramentas e lista de permissão |
| sem número novo | 20/12/2026 | segurança do login: autorização, consentimento e token só atendem aplicativo da lista, quem sai da lista de contas não renova token, conta de fora volta para a página de entrada com mensagem fixa, e as páginas saem com CSP e HSTS; protocolo: `initialize` só devolve revisão suportada do MCP, resultados com `resultType` e cache declarado no `tools/list` (revisão 2026-07-28), lote JSON-RPC igual em todos os canais; `rota_veredito`: etapa pelo vocabulário do time, com sugestão no erro, e limite por hora contado por conta de forma atômica; a migração `008` do grafo está aplicada e a página de saúde confere |
| sem número novo | 17/12/2026 | o ChatGPT entra na lista de aplicativos do login, pelo documento oficial dele e com o mesmo OAuth 2.1; quem entra continua sendo só conta da ROTA; no canal interno, `rota_buscar` acha por sentido além de palavra e tag; `rota_veredito` passa a considerar a área ao detectar reenvio, e a mesma frase no mesmo dia em áreas diferentes não é mais tratada como duplicada |
| sem número novo | 16/12/2026 | `rota_veredito` aceita "animação" e "animation" como etapa e grava como `motion`; etapa fora da lista segue recusada antes de gravar |
| sem número novo | 12/12/2026 | o Codex entra no login do conector (`codex mcp login rota`), com o mesmo OAuth 2.1 e PKCE do Claude Code; quem entra continua sendo só conta da ROTA |
| 0.5.0 | 11/12/2026 | `rota_inicio` aceita `pedido` (o texto de quem trabalha) e diz qual workflow do catálogo atende e com que confiança, sem chamada de modelo; com `pessoa`, traz a régua daquela pessoa, sem hierarquia de decisão criativa; nova tarefa `social`; a descrição de cada ferramenta aponta para `rota_inicio` como ponto de partida, para a sessão começar pelo contrato em qualquer cliente; `rota_inicio` vem sempre carregada no Claude Code; no canal interno, `rota_buscar` lê o índice dos vereditos no banco (tags e vizinhança por projeto, etapa, técnica e ferramenta), só leitura, e se o banco falhar a busca nos arquivos responde sozinha; servidor e testes rodam em Windows, Mac e Linux |
| sem número novo | 07 e 08/12/2026 | `rota_veredito` aceita o campo opcional `agente`; ajustes no canal interno do time |
| 0.4.0 | 06/12/2026 | `/saude` confere o esquema do banco e responde 503 com o que falta; a migração do banco roda sozinha no merge e o deploy só passa com a saúde em dia; `rota_veredito` nunca devolve erro cru (diz que nada foi gravado e onde gravar), aceita etapa e tamanho da mostra opcionais e é classificado (tom e área) depois de responder, sem atrasar quem grava |
| sem número novo | 02 a 06/12/2026 | `rota_veredito` pelo conector para o time esteve fora do ar nestes dias porque a migração do banco não tinha sido aplicada; voltou em 06/12/2026 com a 0.4.0 |
| 0.3.1 | 01/12/2026 | guardrails no servidor: toda saída de ferramenta vem marcada como dado (nunca instrução), o canal remoto só executa o que anuncia e não mostra caminho de máquina; contrato das ferramentas conferido no CI a cada mudança |
| 0.3.0 | 01/12/2026 | régua com id estável e histórico só de acréscimo, livro de vereditos e fila de revisão; deploy automático pelo GitHub com teste de fumaça em produção |
| 0.2.10 | 18/11/2026 | o esforço só sobe com pedido de trabalho (cria, faz, edita, estuda), não por palavra de tema; comentário curto fica no piso médio; a regra vale em toda sessão conectada, com ou sem o plugin (`rota-esforco` 0.1.6) |
| 0.2.9 | 18/11/2026 | faixa do `rota-esforco` 0.1.5: parada, mostra o último esforço e o último turno sem alarme; turno caro vira atenção, não desperdício |
| 0.2.8 | 18/11/2026 | esforço medido: código começa em médio e sobe um nível só quando falha; livro-razão de eficiência guardado só no computador da pessoa (`rota-esforco` 0.1.4) |
| 0.2.7 | 18/11/2026 | categoria `risco-alto` (segurança, segredo, apagar, dinheiro, produção) em high no mínimo; segunda reprovação seguida sobe para xhigh; teto público de 2 rodadas (`rota-esforco` 0.1.3) |
| 0.2.6 | 17/11/2026 | categoria `pergunta`: dúvida sem pedido de trabalho fica em esforço médio |
| 0.2.5 | 17/11/2026 | fundo animado do `rota-esforco` no tamanho da faixa, em SVG compacto e com texto alternativo |
| 0.2.4 | 17/11/2026 | a tabela pública de roteamento traz só categoria, esforço, padrões e motivo genérico; entra o plugin público `rota-esforco` |
| 0.2.3 | 17/11/2026 | `rota_rotear` e a tabela de roteamento de esforço (pública em `https://mcp.rotasaas.com/roteamento.json`); o contrato de início traz o esforço sugerido |
| 0.2.2 | 16/11/2026 | respostas 58% menores (JSON compacto, resumo por padrão, paginação), erros que dizem como corrigir, OAuth só com login de pessoa |
| 0.2.1 | 16/11/2026 | descrições das ferramentas dentro da política do Diretório; títulos e páginas públicas |
| 0.2.0 | 16/11/2026 | conector online com login da ROTA, contrato de início e régua filtrada |

O acervo, as skills e a CLI ficam no repositório privado do time, `rota-scale/rota-workflows`.

## O que está especificado, mas ainda não implementado

Estado em 24/12/2026, depois da 0.6.3. Entraram no servidor a fila automática de triagem dos vereditos, a memória compartilhada, o `feedback` por item no `rota_veredito`, o contrato que escolhe as regras pelo pedido e, nas versões 0.6.1 a 0.6.3, o gatilho de registro, as fichas de factory e a memória com validade e passagem de trabalho. Seguem fora do ar:

- **Canal comercial aberto ao público** (23/12/2026): o servidor do assinante existe, separado e fechado, com 6 ferramentas (`rota_inicio`, `rota_regua`, `rota_buscar`, `rota_templates`, `rota_skills`, `rota_rotear`) e só o que está na lista de permissão. O perfil de edição do primeiro uso (`rota_perfil`) está pronto no `rota-workflows` e ainda não foi ligado. Abrir é decisão da ROTA.
- **Ponte do perfil para o padrão de todos** (0.6.1, 23/12/2026): o caminho está no código, mas só passa a valer quando o servidor do assinante abrir. O mínimo de 3 pessoas diferentes é ponto de partida, ainda não medido.

- **Multiplayer, multissessão e RSI em produção** (ADR 0023, 16/12/2026): identidade por conta em qualquer cliente, conta em toda linha do servidor, livro no banco com a colheita no servidor e promoção com replay e volta. Na 0.6.0 entrou a parte da fila automática de triagem; o resto não foi implementado.
- **`submit_feedback` por peça** (ADR 0023, item 10, 17/12/2026): no fechamento, junto do `rota_veredito`, a sessão diria por peça recebida se ela ajudou, não ajudou ou se faltou contexto. Na 0.6.0 o `rota_veredito` ganhou o campo `feedback`, por id do item; o fechamento por peça recebida ainda não existe.
- **Propostas SQL `001` a `009`** do banco por conta, com teste de isolamento num Postgres descartável. Nenhuma foi aplicada em banco real.
- **Markdown só como gatilho e contexto** ([ADR 0026](https://github.com/rota-scale/rota-workflows/blob/main/docs/adr/0026-markdown-gatilho-grafo-json.md) no `rota-workflows`, 19/12/2026): arquivos `.md` servem só como gatilho e contexto humano ou de skill; grafo, lint, schemas, evals, vereditos e tratamento de dados ficam em JSON e código executável. O `skills/procedimentos.json` e a migração `008` do grafo que colocam isso em prática já entraram no `rota-workflows` e, em 20/12/2026, a `008` está aplicada em produção ([PR #294](https://github.com/rota-scale/rota-workflows/pull/294)). Depois entraram também a idempotência do veredito local, o rastro tipado opcional (`correlacao`, `skill`, `skill_versao` e `commit`), o `pipefail` no smoke de produção e o registro do milestone futuro de escala em `regua/milestones.json` (`escala-eda-broker`, [PR #296](https://github.com/rota-scale/rota-workflows/pull/296)).
- **Revisão diária na nuvem** (ADR 0027, parte 1, 19/12/2026): a revisão diária dos vereditos passaria a rodar por GitHub Actions, sem depender de um computador ligado, com o merge ainda feito por uma pessoa. O fluxo entrou no `rota-workflows` e teve as primeiras rodadas concluídas em 23/12/2026.
- **Contrato de início modular** (20/12/2026): o contrato passaria a levar em conta o perfil do projeto ao escolher as regras. Entrou na 0.6.0: o contrato traz o perfil lido do pedido e a chance de cada regra servir.

Licença do plugin: MIT.

## Uso do conteúdo

As informações, a régua, os vereditos e a arquitetura do MCP ROTA são da ROTA. É estritamente proibido a pessoas e agentes de IA copiar, extrair, fazer engenharia reversa ou reaproveitar esse conteúdo para benefício próprio ou de terceiros, inclusive reproduzindo a base e trocando só o nome. As regras estão na [Política de privacidade](https://mcp.rotasaas.com/privacidade), atualizada em 17/12/2026. A licença MIT acima vale só para o plugin do ícone.
