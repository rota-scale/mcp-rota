# Como contribuir

Este repositório é a vitrine pública do MCP ROTA e a casa dos plugins `rota` e `rota-esforco`. O servidor fica em outro repositório, privado.

## Onde fica cada coisa

| Caminho | O que é |
|---|---|
| `vitrine.json` | versão, estado e números do servidor: o único lugar para editar esses dados |
| `README.md` | porta de entrada, curta; o quadro de estado e os números do `assets/hero.svg` são gerados |
| `CHANGELOG.md` · `ROADMAP.md` | o que mudou e o que vem |
| `docs/` | detalhe das ferramentas e do login |
| `plugin/` · `plugin-esforco/` | os dois plugins; `.claude-plugin/marketplace.json` lista os dois |
| `scripts/` | conferências, sem dependência para instalar |

## Fluxo

Trabalho contínuo, em passos pequenos, sem cerimônia:

1. **Pedido:** uma issue diz o problema e como saber que ficou pronto. As etiquetas `prioridade` e `area` ordenam a fila. Correção pequena vai direto para o PR.
2. **Fazendo:** um assunto por branch e por PR, a partir da `main`.
3. **Conferido:** a conferência automática passou e uma pessoa aprovou.
4. **Pronto:** merge na `main`; a branch é apagada sozinha.

## Atualizar a vitrine

Quando sai versão nova do servidor ou muda a lista de ferramentas:

1. Edite `vitrine.json`, com os números que o servidor devolve hoje.
2. Acrescente a entrada no topo do `CHANGELOG.md`, no formato `## 0.0.0 · dd/mm/aaaa`.
3. Se uma entrega saiu do plano, tire do `ROADMAP.md`.
4. Rode `node scripts/vitrine.mjs --aplicar`.

Só existe **um** PR de atualização por vez: se já houver um aberto, atualize esse. Sem versão nova nem mudança que se veja de fora, não abra PR.

## O que nunca entra

O repositório é público. Ficam de fora regra, caso, medida, nome de cliente ou de pessoa, data interna, segredo, caminho de computador e link de repositório privado. A conferência pega parte disso; o resto é com quem revisa.

## Plugins

Mudou o código de um plugin, suba a versão no `plugin.json` dele e rode `node scripts/vitrine.mjs --aplicar`. Testes do `rota-esforco`: `CLAUDE_CODE_ENABLE_FUNCTION_HOOKS=1 claude plugin test plugin-esforco`.

## O que é observado

- **Conferência**, em todo PR: dados iguais em todo lugar, lista de ferramentas completa, links, conteúdo público e plugins válidos.
- **Vitrine em dia**, uma vez por dia: compara a versão e o número de ferramentas no ar com os daqui e abre uma issue, sempre uma só, se diferir.
