# Login e segurança

[Voltar ao README](../README.md) · [Relatar uma falha](../SECURITY.md)

- **OAuth 2.1 com PKCE:** só contas Google do domínio da ROTA entram, e o token vale só para este servidor.
- **Clientes:** só os do Claude, do Claude Code, do Codex e do ChatGPT, cada um pela URL exata do seu Client ID Metadata Document; o aplicativo novo entra só por decisão registrada e com teste. A lista diz qual aplicativo pode pedir o login, não quem entra. Não há registro dinâmico nem token de máquina sem usuário. As rotas de autorização, consentimento e token só atendem aplicativo dessa lista, e quem sai da lista de contas não recebe token novo, nem na renovação.
- **Validação do emissor:** o servidor responde com `iss` (RFC 9207).
- **Páginas de login:** conta de fora da ROTA volta para a página de entrada com uma mensagem fixa, em vez de um erro cru; as páginas saem com CSP e HSTS.
- **Protocolo:** o `initialize` só devolve uma revisão do MCP que o servidor suporta (revisão desconhecida recebe a mais nova), e lote JSON-RPC é atendido do mesmo jeito em todos os canais, com teto de 20 mensagens.
- **Dados:** ficam no Postgres da ROTA. Dois serviços de fora recebem texto: a OpenAI, na busca, e o Jev, da TypeSafe, na classificação do veredito. O que cada um recebe está na [privacidade](https://mcp.rotasaas.com/privacidade). Nenhuma ferramenta gera mídia nem move dinheiro.
- **Páginas públicas:** [documentação](https://mcp.rotasaas.com/docs) · [privacidade](https://mcp.rotasaas.com/privacidade) · [saúde](https://mcp.rotasaas.com/saude), que também confere o esquema do banco (tabelas, visões e permissões) e responde 503 se faltar uma migração.
- **Suporte:** rota@rotasaas.com.
