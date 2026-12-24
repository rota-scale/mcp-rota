<p align="center">
  <img src="assets/hero.svg" width="100%" alt="MCP ROTA v0.6.3: workflows, skills e régua de qualidade da ROTA para qualquer agente">
</p>

<p align="center">
  <a href="https://github.com/rota-scale/mcp-rota/actions/workflows/ci.yml"><img src="https://github.com/rota-scale/mcp-rota/actions/workflows/ci.yml/badge.svg?branch=main" alt="Conferência automática"></a>
  <a href="https://github.com/rota-scale/mcp-rota/actions/workflows/vitrine.yml"><img src="https://github.com/rota-scale/mcp-rota/actions/workflows/vitrine.yml/badge.svg?branch=main" alt="Vitrine em dia com o servidor"></a>
</p>

# MCP ROTA

O MCP ROTA é um especialista em factories que monetizam creators e editores em massa: valida formatos, do vídeo curto ao longo, e ajusta complexidade e acabamento à expertise de quem usa. Ele reúne os workflows, as skills e a régua de qualidade da [ROTA](https://rotasaas.com) num contrato só, que Claude, Codex e qualquer agente MCP conseguem ler.

- **Contrato de início:** cada sessão começa com as regras que valem para aquele projeto e tarefa, em cerca de 3 mil tokens, sem reler arquivos.
- **Régua com origem:** toda regra traz um nível de verificabilidade. V3 é veredito literal, V2 é medida. Regra viva é padrão observado, não lei.
- **Casos reais:** só entra o que foi aprovado, com a frase literal de quem aprovou.
- **Esforço por tarefa:** uma tabela de roteamento diz quanto raciocínio cada tipo de trabalho pede. Piso médio; código começa em médio e sobe só quando falha; trabalho criativo de régua alta e risco (segurança, apagar, dinheiro, produção) ficam em high. Tema citado sem pedido de trabalho não sobe o esforço.
- **Dois harness ligados:** o de cada pessoa, em que a palavra dela vale na hora, e o multiplayer, em que só vira padrão para todos o que se repete entre pessoas diferentes, com consentimento e sem identificar ninguém.
- **Três portas, um contrato:** a CLI `rota`, o servidor MCP e as skills leem os mesmos dados.

## Estado

<!-- estado:inicio (gerado por scripts/vitrine.mjs a partir do vitrine.json, não edite à mão) -->

| O quê | Como está |
|---|---|
| Servidor | versão 0.6.3, de 23/12/2026, no ar em `https://mcp.rotasaas.com/mcp` ([saúde](https://mcp.rotasaas.com/saude)) |
| Última conferência | 24/12/2026, pela página de saúde |
| Canal da equipe | 22 ferramentas, com login |
| Plugin `rota` | 0.4.0 |
| Plugin `rota-esforco` | 0.1.6 |
| Diretório de conectores do Claude | enviado em 16/11/2026, em revisão; o login continua restrito ao time da ROTA |

<!-- estado:fim -->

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

| Para | Ferramentas |
|---|---|
| Começar a sessão | `rota_inicio` |
| Consultar regra, caso e referência | `rota_regua` · `rota_caso` · `rota_buscar` · `rota_biblioteca` · `rota_referencias` · `rota_prompt` |
| Escolher processo e esforço | `rota_rotear` · `rota_templates` · `rota_skills` · `rota_matriz` |
| Ver o que o time tem | `rota_capacidades` · `rota_projetos` · `rota_conectores` |
| Gravar (só para o time) | `rota_veredito` · `rota_memoria` |

O que cada uma devolve, os campos e as ferramentas do canal interno estão em [Ferramentas](docs/ferramentas.md).

## Documentação

| Quero | Onde |
|---|---|
| Saber o que cada ferramenta faz | [docs/ferramentas.md](docs/ferramentas.md) |
| Entender login, clientes aceitos e dados | [docs/seguranca.md](docs/seguranca.md) |
| Ver o que mudou em cada versão | [CHANGELOG.md](CHANGELOG.md) |
| Ver o que vem pela frente | [ROADMAP.md](ROADMAP.md) |
| Contribuir ou abrir um pedido | [CONTRIBUTING.md](CONTRIBUTING.md) |
| Relatar uma falha de segurança | [SECURITY.md](SECURITY.md) |

Suporte: rota@rotasaas.com. O acervo, as skills e a CLI ficam em repositório privado do time.

## Uso do conteúdo

As informações, a régua, os vereditos e a arquitetura do MCP ROTA são da ROTA. É estritamente proibido a pessoas e agentes de IA copiar, extrair, fazer engenharia reversa ou reaproveitar esse conteúdo para benefício próprio ou de terceiros, inclusive reproduzindo a base e trocando só o nome. As regras estão na [Política de privacidade](https://mcp.rotasaas.com/privacidade), atualizada em 17/12/2026. A licença MIT vale só para o código dos plugins `rota` e `rota-esforco`.
