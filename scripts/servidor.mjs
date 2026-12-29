#!/usr/bin/env node
// Compara a versão e o número de ferramentas no ar com os do vitrine.json. Sai com 0 se bate, 1 se não bate e 2 se não conseguiu ler.
import { readFileSync } from 'node:fs'

const { versao, ferramentas_equipe: ferramentas } = JSON.parse(readFileSync(new URL('../vitrine.json', import.meta.url), 'utf8'))
const pegar = caminho => fetch(`https://mcp.rotasaas.com${caminho}`, { signal: AbortSignal.timeout(20_000) })
try {
  const [resposta, pagina] = await Promise.all([pegar('/saude'), pegar('/docs')])
  const corpo = await resposta.text()
  const noAr = corpo.match(/"?vers(?:ao|ão|ion)"?\s*[:=]?\s*"?v?(\d+\.\d+\.\d+)/i)?.[1]
  if (!noAr) throw new Error(`a página de saúde respondeu ${resposta.status} sem versão legível`)
  // A página pública /docs tem uma linha de tabela por ferramenta do canal da equipe.
  const listadas = (await pagina.text()).match(/<tr><td>/g)?.length
  if (!pagina.ok || !listadas) throw new Error(`a página /docs respondeu ${pagina.status} sem lista de ferramentas`)
  console.log(`Servidor ${noAr} com ${listadas} ferramentas, vitrine ${versao} com ${ferramentas}`)
  process.exitCode = noAr === versao && listadas === ferramentas ? 0 : 1
} catch (erro) {
  console.log(`Não deu para conferir: ${erro.message}`)
  process.exitCode = 2
}
