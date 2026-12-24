#!/usr/bin/env node
// Compara a versão no ar com a do vitrine.json. Sai com 0 se bate, 1 se não bate e 2 se não conseguiu ler.
import { readFileSync } from 'node:fs'

const { versao } = JSON.parse(readFileSync(new URL('../vitrine.json', import.meta.url), 'utf8'))
try {
  const resposta = await fetch('https://mcp.rotasaas.com/saude', {
    headers: { accept: 'application/json' },
    signal: AbortSignal.timeout(20_000),
  })
  const corpo = await resposta.text()
  const noAr = corpo.match(/"?vers(?:ao|ão|ion)"?\s*[:=]?\s*"?v?(\d+\.\d+\.\d+)/i)?.[1]
  if (!noAr) throw new Error(`a página de saúde respondeu ${resposta.status} sem versão legível`)
  console.log(`Servidor ${noAr} (HTTP ${resposta.status}), vitrine ${versao}`)
  process.exitCode = noAr === versao ? 0 : 1
} catch (erro) {
  console.log(`Não deu para conferir: ${erro.message}`)
  process.exitCode = 2
}
