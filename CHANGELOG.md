# Histórico de versões

O que mudou no servidor do MCP ROTA, da mais nova para a mais antiga. Entrada "sem número novo" é mudança que entrou no ar sem trocar a versão. A versão de cada plugin fica no `plugin.json` dele.

## 0.7.0 · 29/12/2026

- `rota_peca`: as etapas de uma peça de vídeo (mapa, teste, veredito e entrega) ficam no servidor, e outra sessão retoma de onde parou
- `rota_skills` entrega até cinco skills numa chamada, arquivo longo em partes e, para as skills que rodam, o kit para baixar, executar e conferir
- `rota_inicio` escolhe as skills pelo pedido, lembra o que a pessoa reprovou e segue em aberto, e traz o andamento da peça, o método e a função do formato. Aceita formato, duração e escopo do vídeo
- `rota_veredito` aceita mais de uma área, mostra as regras próximas para ligar o veredito a elas e deixa corrigir a ficha da técnica sem repetir o veredito
- `rota_buscar` traz também o veredito recente da própria pessoa
- `rota_regua` mostra a régua numa data e a fila de conflitos, e ganha as áreas `3d` e `vfx`
- `rota_creditos`: cada pessoa do time vê o próprio uso da semana e como gastar menos. Só mede, não bloqueia
- A página de privacidade explica o que a OpenAI e o Jev recebem

## 0.6.3 · 23/12/2026

- Memória compartilhada com validade, marcação de `vencida` ou `errada`, origem declarada e passagem de trabalho entre sessões
- `rota instalar --cliente <c> --aplicar` prepara a pasta do projeto (ganchos, bloco de instruções e skills de memória), conferindo antes de gravar
- Depois de compactar, Claude Code e Codex recebem de volta os primeiros e os últimos pedidos da pessoa, lidos no próprio computador
- Memória longa não barra mais as seguintes no `rota_inicio`
- Medida local de uso da memória, só números e sem rede

## 0.6.2 · 23/12/2026

- `rota_veredito` ganha o campo opcional `apoia`, com as regras que o veredito reforça
- Ficha de técnica com erro não derruba mais o veredito
- Fichas de factory no `rota_templates`, com estado calculado (hipótese, em teste ou validada com 3 pessoas ou mais)
- O teste de fumaça de produção espera a migração do banco

## 0.6.1 · 23/12/2026

- Gatilho de registro no fim da resposta no Claude Code e no Codex, com leitura local
- Ponte do perfil de cada pessoa para o padrão de todos, só com consentimento, lista fechada e 3 pessoas diferentes ou mais, valendo quando o servidor do assinante abrir
- Busca do índice corrigida, sem estourar o tempo
- Regra derrubada não trava a que a substitui
- `rota_skills` entrega os arquivos de apoio da skill
- Sonda de hora em hora confere produção e abre aviso depois de duas falhas seguidas
- Argumento com nome errado volta com sugestão nos dois canais

## 0.6.0 · 23/12/2026

- O MCP ROTA passa a se apresentar como especialista em factories que monetizam creators e editores em massa
- `rota_memoria`, memória compartilhada que vale em qualquer computador
- `sua_palavra` em `rota_inicio` e `rota_regua`, com fila automática de triagem dos vereditos, sem leitura manual
- O contrato traz as regras do que foi pedido
- Projeto dito como a pessoa fala
- `rota_veredito` aceita `feedback` por item
- Argumento com nome ou tipo errado volta com aviso
- Canal para assinantes em servidor próprio, ainda fechado

## Sem número novo · 20/12/2026

- Segurança do login: autorização, consentimento e token só atendem aplicativo da lista, quem sai da lista de contas não renova token, conta de fora volta para a página de entrada com mensagem fixa, e as páginas saem com CSP e HSTS
- Protocolo: `initialize` só devolve revisão suportada do MCP, resultados com `resultType` e cache declarado no `tools/list` (revisão 2026-07-28), lote JSON-RPC igual em todos os canais
- `rota_veredito`: etapa pelo vocabulário do time, com sugestão no erro, e limite por hora contado por conta de forma atômica
- Banco em dia, conferido pela página de saúde

## Sem número novo · 17/12/2026

- O ChatGPT entra na lista de aplicativos do login, pelo documento oficial dele e com o mesmo OAuth 2.1
- Quem entra continua sendo só conta da ROTA
- No canal interno, `rota_buscar` acha por sentido além de palavra e tag
- `rota_veredito` passa a considerar a área ao detectar reenvio, e a mesma frase no mesmo dia em áreas diferentes não é mais tratada como duplicada

## Sem número novo · 16/12/2026

- `rota_veredito` aceita "animação" e "animation" como etapa e grava como `motion`
- Etapa fora da lista segue recusada antes de gravar

## Sem número novo · 12/12/2026

- O Codex entra no login do conector (`codex mcp login rota`), com o mesmo OAuth 2.1 e PKCE do Claude Code
- Quem entra continua sendo só conta da ROTA

## 0.5.0 · 11/12/2026

- `rota_inicio` aceita `pedido` (o texto de quem trabalha) e diz qual workflow do catálogo atende e com que confiança, sem chamada de modelo
- Com `pessoa`, traz a régua daquela pessoa, sem hierarquia de decisão criativa
- Nova tarefa `social`
- A descrição de cada ferramenta aponta para `rota_inicio` como ponto de partida, para a sessão começar pelo contrato em qualquer cliente
- `rota_inicio` vem sempre carregada no Claude Code
- No canal interno, `rota_buscar` lê o índice dos vereditos no banco (tags e vizinhança por projeto, etapa, técnica e ferramenta), só leitura, e se o banco falhar a busca nos arquivos responde sozinha
- Servidor e testes rodam em Windows, Mac e Linux

## Sem número novo · 07 e 08/12/2026

- `rota_veredito` aceita o campo opcional `agente`
- Ajustes no canal interno do time

## 0.4.0 · 06/12/2026

- `/saude` confere o esquema do banco e responde 503 com o que falta
- A migração do banco roda sozinha no merge e o deploy só passa com a saúde em dia
- `rota_veredito` nunca devolve erro cru (diz que nada foi gravado e onde gravar), aceita etapa e tamanho da mostra opcionais e é classificado (tom e área) depois de responder, sem atrasar quem grava

## Sem número novo · 02 a 06/12/2026

- `rota_veredito` pelo conector para o time esteve fora do ar nestes dias porque a migração do banco não tinha sido aplicada
- Voltou em 06/12/2026 com a 0.4.0

## 0.3.1 · 01/12/2026

- Guardrails no servidor: toda saída de ferramenta vem marcada como dado (nunca instrução), o canal remoto só executa o que anuncia e não mostra caminho de máquina
- Contrato das ferramentas conferido no CI a cada mudança

## 0.3.0 · 01/12/2026

- Régua com id estável e histórico só de acréscimo, livro de vereditos e fila de revisão
- Deploy automático pelo GitHub com teste de fumaça em produção

## 0.2.10 · 18/11/2026

- O esforço só sobe com pedido de trabalho (cria, faz, edita, estuda), não por palavra de tema
- Comentário curto fica no piso médio
- A regra vale em toda sessão conectada, com ou sem o plugin (`rota-esforco` 0.1.6)

## 0.2.9 · 18/11/2026

- Faixa do `rota-esforco` 0.1.5: parada, mostra o último esforço e o último turno sem alarme
- Turno caro vira atenção, não desperdício

## 0.2.8 · 18/11/2026

- Esforço medido: código começa em médio e sobe um nível só quando falha
- Livro-razão de eficiência guardado só no computador da pessoa (`rota-esforco` 0.1.4)

## 0.2.7 · 18/11/2026

- Categoria `risco-alto` (segurança, segredo, apagar, dinheiro, produção) em high no mínimo
- Segunda reprovação seguida sobe para xhigh
- Teto público de 2 rodadas (`rota-esforco` 0.1.3)

## 0.2.6 · 17/11/2026

- Categoria `pergunta`: dúvida sem pedido de trabalho fica em esforço médio

## 0.2.5 · 17/11/2026

- Fundo animado do `rota-esforco` no tamanho da faixa, em SVG compacto e com texto alternativo

## 0.2.4 · 17/11/2026

- A tabela pública de roteamento traz só categoria, esforço, padrões e motivo genérico
- Entra o plugin público `rota-esforco`

## 0.2.3 · 17/11/2026

- `rota_rotear` e a tabela de roteamento de esforço (pública em `https://mcp.rotasaas.com/roteamento.json`)
- O contrato de início traz o esforço sugerido

## 0.2.2 · 16/11/2026

- Respostas 58% menores (JSON compacto, resumo por padrão, paginação), erros que dizem como corrigir, OAuth só com login de pessoa

## 0.2.1 · 16/11/2026

- Descrições das ferramentas dentro da política do Diretório
- Títulos e páginas públicas

## 0.2.0 · 16/11/2026

- Conector online com login da ROTA, contrato de início e régua filtrada
