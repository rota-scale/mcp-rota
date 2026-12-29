# Ferramentas do MCP ROTA

[Voltar ao README](../README.md) · [O que mudou em cada versão](../CHANGELOG.md)

São 24 ferramentas no canal da equipe. Nenhuma gera mídia nem move dinheiro.

## Consulta

Só leitura, marcadas com `readOnlyHint` e título.

| Ferramenta | O que devolve |
|---|---|
| `rota_inicio` | o contrato de início (detalhe abaixo) |
| `rota_regua` | régua por área, filtrada por estado e etapa (`secao`), compacta e paginada. Com `em` ou `sabido`, a régua numa data; com `estado=conflitos`, a fila de revisão da área |
| `rota_rotear` | esforço e modelo sugeridos para uma mensagem ou tarefa, com o motivo e a fonte |
| `rota_caso` | casos aprovados: veredito literal, o que funcionou e as etapas |
| `rota_templates` | templates de workflow e skill, e as fichas de factory: receitas para ganhar com um formato, com níveis, conferência, medida e estado calculado (hipótese, em teste ou validada) |
| `rota_matriz` | o que já tem prova, por meio |
| `rota_skills` | o catálogo; com `nome`, a skill e a lista dos arquivos de apoio; com `nomes`, até cinco skills; com `arquivo`, o texto de um arquivo de apoio, em partes (`pagina`) quando é longo; com `rodar`, as skills que rodam, com o kit para baixar, executar e conferir |
| `rota_biblioteca` | motions aprovados, resumidos; o id traz a ficha inteira |
| `rota_referencias` | imagens de referência: contagem por grupo, ou 30 por página com `tema` |
| `rota_buscar` | busca no acervo por palavra, tag e sentido. Uma pergunta inteira devolve também os vereditos e as regras ligados a ela. Com login, traz ainda o veredito recente da própria pessoa |
| `rota_prompt` | prompts aprovados |
| `rota_capacidades` · `rota_projetos` · `rota_conectores` | ferramentas do time com data de checagem, projetos ativos e conectores |
| `rota_creditos` | créditos da semana de quem entrou com login: quanto usou, quanto resta, onde gastou e como gastar menos. Só mede, não bloqueia |
| `rota_tecnica` | registro de técnicas: o que deu certo, o que evitar e a margem de acerto |
| `rota_papers` | papers que sustentam a régua e as decisões |
| `rota_consentimento` | o termo de uso de dados e o estado de cada pessoa |
| `rota_prompt_pack` · `rota_prompt_check` | pacote e portão de prompt, antes de pedir a geração |
| `rota_gerar` | confere perfil, workspace, pessoa e custo de um pedido de geração na Higgsfield; não gera nem aprova |

### O contrato de início

`rota_inicio` recebe pessoa, projeto e pedido (ou tarefa) e devolve:

- o workflow do catálogo em que o pedido caiu e a confiança, sem chamada de modelo;
- a régua da pessoa e as regras confirmadas das áreas da tarefa, sem duplicata;
- `sua_palavra`: o que a pessoa do login já disse sobre o assunto (também em `rota_regua`);
- skills escolhidas pelo pedido, progresso, últimos vereditos, o que já foi reprovado e o que segue em aberto;
- em peça de vídeo, onde ela parou (`andamento`), o método e a função do formato (`planta`);
- o esforço sugerido e, quando a tarefa tem conector próprio, o estado dele e como conferir.

O projeto pode ser dito como a pessoa fala ("Projeto 001", "#001", "reel 016"). Em vídeo, `formato_video`, `duracao_video` e `escopo_video` afinam o contrato. Sem parâmetros, vem o briefing geral.

## Gravação

Só para o time, com login de pessoa. Assinante e token sem pessoa não veem nem executam.

### `rota_veredito`

Grava o veredito literal. O autor vem do login, nunca de um argumento. A linha entra numa caixa só de acréscimo e só vira regra depois da revisão diária. Há limite por hora e por conta, e a mesma frase na mesma área não entra duas vezes no mesmo dia.

Campos opcionais:

- `etapa`: segue o vocabulário do time; nome falado vira o canônico, e etapa que não existe volta com sugestão;
- `mostra`: o tamanho da mostra;
- `agente`: qual agente escreveu o texto;
- `feedback`: `ajudou:` ou `nao_ajudou:` com o id do item entregue;
- `outras_areas`: até três áreas além da principal, para a lição aparecer em todas;
- `apoia`: ids das regras que o veredito reforça, sem mudar o estado delas. Depois de gravar, o servidor mostra regras próximas, e repetir a chamada com `apoia` faz a ligação;
- `ficha`: a técnica usada; ficha com erro fica de fora, com aviso, sem derrubar o veredito. Repetir a frase com a ficha certa, no mesmo dia, acrescenta só a ficha.

### `rota_memoria`

Um fato durável gravado num computador é lido no outro.

- **Escopo:** pessoal (padrão), projeto ou equipe. Só quem gravou muda ou apaga.
- **Validade:** opcional; o fato vencido sai do contrato e da busca, sem ser apagado.
- **Correção:** quem lê memória de projeto ou equipe pode marcar `vencida` ou `errada`, com o nome de quem marcou.
- **Origem:** pessoa, agente, ferramenta ou desconhecida.
- **Passagem de trabalho:** uma sessão deixa objetivo, feito, falta e evidência, e uma única sessão assume. Pessoal por padrão, vale 14 dias.
- **Recusa** segredo, e-mail e caminho de computador.

### `rota_peca`

Guarda na conta da pessoa as etapas de uma peça de vídeo ou animação, iguais em qualquer sessão ou aplicativo: `mapa` dos blocos, `teste` de um bloco contra o mapa, `veredito` e `entrega`. Cada etapa só libera com a prova da anterior; sem ela, volta o que falta. `ver` mostra onde a peça parou.

## Em todas

- Argumento com nome errado volta com aviso e a lista do que a ferramenta aceita.
- Toda saída vem marcada como dado, nunca instrução.
