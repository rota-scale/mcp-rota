#!/usr/bin/env node
// Confere a vitrine. Com --aplicar, antes atualiza o README e o hero a partir do vitrine.json.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const ler = arquivo => readFileSync(join(raiz, arquivo), 'utf8')
const json = arquivo => JSON.parse(ler(arquivo))
const erros = []

const v = json('vitrine.json')
const lojas = json('.claude-plugin/marketplace.json').plugins
const plugins = lojas.map(p => ({ ...p, manifesto: json(join(p.source, '.claude-plugin/plugin.json')) }))

const estado = `| O quê | Como está |
|---|---|
| Servidor | versão ${v.versao}, de ${v.data_versao}, no ar em \`https://mcp.rotasaas.com/mcp\` ([saúde](https://mcp.rotasaas.com/saude)) |
| Última conferência | ${v.conferido_em}, pelas páginas públicas de saúde e de documentação |
| Canal da equipe | ${v.ferramentas_equipe} ferramentas, com login |
${plugins.map(p => `| Plugin \`${p.name}\` | ${p.manifesto.version} |`).join('\n')}
| Diretório de conectores do Claude | ${v.diretorio_claude} |`

// Cada alvo é um trecho que repete um dado do vitrine.json.
const alvos = [
  ['README.md', /(<!-- estado:inicio[^\n]*-->\n)[\s\S]*?(<!-- estado:fim -->)/, `$1\n${estado}\n\n$2`],
  ['README.md', /(alt="MCP ROTA v)[\d.]+/, `$1${v.versao}`],
  ['assets/hero.svg', /(aria-label="MCP ROTA )[\d.]+/, `$1${v.versao}`],
  ['assets/hero.svg', /(>v)[\d.]+(<\/text>)/, `$1${v.versao}$2`],
  ...Object.entries(v.acervo).map(([nome, n]) =>
    ['assets/hero.svg', new RegExp(`(>)\\d+(</text><text [^>]*>${nome}</text>)`), `$1${n}$2`]),
  ['docs/ferramentas.md', /(São )\d+( ferramentas no canal da equipe)/, `$1${v.ferramentas_equipe}$2`],
]
const aplicar = process.argv.includes('--aplicar')
for (const [arquivo, trecho, novo] of alvos) {
  const antes = ler(arquivo)
  if (!trecho.test(antes)) {
    erros.push(`${arquivo}: não achei o trecho ${trecho}`)
    continue
  }
  // A função evita que "$1" seguido de um número seja lido como outro grupo.
  const depois = antes.replace(trecho, (...grupos) => novo.replace(/\$(\d)/g, (_, i) => grupos[i]))
  if (antes === depois) continue
  if (aplicar) writeFileSync(join(raiz, arquivo), depois)
  else erros.push(`${arquivo}: diferente do vitrine.json. Rode: node scripts/vitrine.mjs --aplicar`)
}

const topo = ler('CHANGELOG.md').match(/^## (\d+\.\d+\.\d+) · (\S+)$/m)
if (topo?.[1] !== v.versao || topo?.[2] !== v.data_versao) {
  erros.push(`CHANGELOG.md: a versão mais nova é ${topo?.[1]} de ${topo?.[2]}, e o vitrine.json diz ${v.versao} de ${v.data_versao}`)
}
const citadas = new Set(ler('docs/ferramentas.md').match(/\brota_[a-z_]+/g))
if (citadas.size !== v.ferramentas_equipe) {
  erros.push(`docs/ferramentas.md: cita ${citadas.size} ferramentas, e o vitrine.json diz ${v.ferramentas_equipe}`)
}
for (const p of plugins) {
  if (p.name !== p.manifesto.name) erros.push(`${p.source}: o marketplace chama de ${p.name}, o plugin.json de ${p.manifesto.name}`)
}

// O repositório é público: nada de link para repositório privado, caminho de computador, segredo ou e-mail de pessoa.
const proibidos = [
  [/github\.com\/rota-scale\/(?!mcp-rota\b)[\w.-]+/g, 'link para outro repositório da ROTA'],
  [/(?:\/Users\/|\/home\/|[A-Z]:\\Users\\)[\w.-]+/g, 'caminho de computador'],
  [/\b(?:sk-[\w-]{16,}|gh[pousr]_\w{20,}|github_pat_\w{20,}|AKIA[0-9A-Z]{16}|xox[abprs]-[\w-]{10,})/g, 'segredo'],
  [/\b(?!rota@rotasaas\.com\b)[\w.+-]+@[\w-]+\.(?:com|br|net|org|io|ai)\b/g, 'e-mail que não é o de suporte'],
]
const arquivos = execFileSync('git', ['ls-files', '-co', '--exclude-standard'], { cwd: raiz, encoding: 'utf8' })
  .split('\n').filter(a => /\.(md|json|ya?ml|mjs|tsx?|svg)$|CODEOWNERS$/.test(a) && existsSync(join(raiz, a)))
for (const arquivo of arquivos) {
  const texto = ler(arquivo)
  for (const [padrao, nome] of proibidos) {
    for (const [achado] of texto.matchAll(padrao)) {
      // Nunca repete o segredo no log, que também é público.
      erros.push(`${arquivo}: ${nome}${nome === 'segredo' ? '' : ` (${achado})`}`)
    }
  }
  if (!arquivo.endsWith('.md')) continue
  for (const [, destino] of texto.matchAll(/\]\((?!https?:|mailto:|#)([^)#\s]+)[^)]*\)/g)) {
    if (!existsSync(join(raiz, dirname(arquivo), destino))) erros.push(`${arquivo}: link quebrado para ${destino}`)
  }
}

if (erros.length) {
  console.error(erros.map(e => `x ${e}`).join('\n'))
  process.exit(1)
}
console.log(`Vitrine em ordem: servidor ${v.versao}, ${plugins.map(p => `${p.name} ${p.manifesto.version}`).join(', ')}, ${arquivos.length} arquivos conferidos.`)
