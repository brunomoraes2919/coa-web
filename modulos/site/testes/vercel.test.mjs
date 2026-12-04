// Testes das regras de cabeçalho do vercel.json: uma CSP só para o site todo (desde 04/12/2026 não há mais o módulo
// Montagens de Painel, que tinha uma CSP própria com frame-src https:). Rodar na raiz: node --test "modulos/site/testes/*.test.mjs"
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { lerVercel, regrasDoCaminho, cabecalhosDoCaminho } from '../scripts/vercel-cabecalhos.mjs'

const V = lerVercel()
const regrasComCsp = (c) => regrasDoCaminho(c, V).filter((r) => r.headers.some((h) => h.key === 'Content-Security-Policy'))
const diretivas = (csp) => Object.fromEntries(csp.split(';').map((d) => d.trim()).filter(Boolean).map((d) => { const [k, ...v] = d.split(/\s+/); return [k, v.join(' ')] }))
const csp = (c) => diretivas(cabecalhosDoCaminho(c, V)['content-security-policy'])
const CAMINHOS = ['/', '/index.html', '/previsao/index.html', '/acompanhamento/index.html', '/rastreamento/', '/rastreamento/index.html', '/rastreamento/assets/index-abc123.js', '/api/gnss', '/painel', '/painel/index.html', '/assets/logo-coa-web.png']

test('o site todo tem uma regra de CSP só, com o frame-src de antes (só o widget do Windy)', () => {
  for (const c of CAMINHOS) {
    assert.equal(regrasComCsp(c).length, 1, c)
    assert.equal(csp(c)['frame-src'], "'self' https://embed.windy.com", c)
  }
})

test('todo caminho recebe os cabeçalhos de segurança', () => {
  for (const c of CAMINHOS) {
    const h = cabecalhosDoCaminho(c, V)
    for (const k of ['x-frame-options', 'x-content-type-options', 'referrer-policy', 'permissions-policy', 'strict-transport-security', 'cross-origin-opener-policy']) assert.ok(h[k], c + ' ' + k)
  }
})

test('o cache dos arquivos continua valendo', () => {
  // desde ef9617b (04/12/2026) os js/css de assets/ são conferidos a cada abertura (304 se não mudaram), para
  // ninguém ficar com o index.html novo e o casca.js velho; as imagens seguem com cache de 1 dia
  assert.match(cabecalhosDoCaminho('/assets/curiosidades.js', V)['cache-control'], /max-age=0, must-revalidate/)
  assert.match(cabecalhosDoCaminho('/assets/coa-loader.css', V)['cache-control'], /max-age=0, must-revalidate/)
  assert.match(cabecalhosDoCaminho('/assets/logo-coa-web.png', V)['cache-control'], /max-age=86400/)
  assert.match(cabecalhosDoCaminho('/acompanhamento/logo.png', V)['cache-control'], /max-age=86400/)
  assert.match(cabecalhosDoCaminho('/mapas/assets/index.js', V)['cache-control'], /immutable/)
})

// Rastreamento (rastreamento/index.html?embed=1): fala por WebSocket com o servidor do Tracker. A conexão sai da
// página do COA WEB (o iframe é da mesma origem), então a CSP precisa liberar o endereço.
const TRACKER_WSS = 'wss://34-28-129-150.sslip.io'

test('rastreamento: a CSP liberam o WebSocket do Tracker no connect-src, e só ele a mais', () => {
  for (const c of ['/index.html', '/rastreamento/index.html']) {
    const fontes = csp(c)['connect-src'].split(/\s+/)
    assert.ok(fontes.includes(TRACKER_WSS), c)
    assert.deepEqual(fontes.filter((f) => /^wss?:/.test(f)).sort(), ['wss://34-28-129-150.sslip.io', 'wss://pkaxbitsqxjxjlwnhjhd.supabase.co'], c)
    assert.ok(fontes.includes('https://server.arcgisonline.com'), c) // nomes e fundos claro/escuro da Esri
  }
})

// Satélite do Rastreamento: o do Google (mt0-3.google.com), igual à plataforma — escolha do Bruno em 03/12/2026. O 2D
// (Leaflet) pede por <img> e o 3D (MapLibre) por fetch: img-src e connect-src, na CSP. Nenhum outro Google.
const GOOGLE_SATELITE = ['https://mt0.google.com', 'https://mt1.google.com', 'https://mt2.google.com', 'https://mt3.google.com']

test('rastreamento: a CSP liberam o satélite do Google no img-src e no connect-src, e nenhum outro Google', () => {
  for (const c of ['/index.html', '/rastreamento/index.html']) {
    for (const diretiva of ['img-src', 'connect-src']) {
      const fontes = csp(c)[diretiva].split(/\s+/)
      for (const g of GOOGLE_SATELITE) assert.ok(fontes.includes(g), `${c} ${diretiva} ${g}`)
      assert.deepEqual(fontes.filter((f) => /google/.test(f)).sort(), GOOGLE_SATELITE, `${c} ${diretiva}`)
    }
  }
})

// Os modelos 3D dos veículos (GLB comprimido) são abertos por um decodificador em WebAssembly: o script-src libera
// compilar WebAssembly ('wasm-unsafe-eval'), mas continua sem 'unsafe-eval' (nada de eval/new Function em JavaScript).
test('rastreamento: a CSP liberam WebAssembly e continuam sem unsafe-eval', () => {
  for (const c of ['/index.html', '/rastreamento/index.html']) {
    const fontes = csp(c)['script-src'].split(/\s+/)
    assert.ok(fontes.includes("'wasm-unsafe-eval'"), c)
    assert.ok(!fontes.includes("'unsafe-eval'"), c)
  }
})

test('rastreamento: os arquivos com hash do build ficam em cache imutável; o index.html e os modelos não', () => {
  assert.match(cabecalhosDoCaminho('/rastreamento/assets/index-abc123.js', V)['cache-control'], /immutable/)
  assert.match(cabecalhosDoCaminho('/sat/assets/index-abc123.js', V)['cache-control'], /immutable/)
  assert.equal(cabecalhosDoCaminho('/rastreamento/index.html', V)['cache-control'], undefined)
  assert.equal(cabecalhosDoCaminho('/rastreamento/moto.glb', V)['cache-control'], undefined)
  assert.match(cabecalhosDoCaminho('/rastreamento/moto.webp', V)['cache-control'], /max-age=86400/)
})
