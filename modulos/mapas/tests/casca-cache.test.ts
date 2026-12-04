// A casca do COA (index.html + assets/*.js|css) não tem hash no nome dos arquivos. Em 04/12 o botão
// Cadastros entrou no index.html e a rota 'cercas' no assets/casca.js, mas o navegador de quem já tinha
// aberto o COA continuou com o casca.js antigo (cache de 1 dia + 7 de reaproveitamento): o botão aparecia
// e o clique caía no Dashboard. Estes testes travam as duas pontas desse defeito.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const raiz = (caminho: string) => fileURLToPath(new URL(`../../../${caminho}`, import.meta.url));
const indexHtml = readFileSync(raiz('index.html'), 'utf8');
const casca = readFileSync(raiz('assets/casca.js'), 'utf8');
const vercel = JSON.parse(readFileSync(raiz('vercel.json'), 'utf8')) as {
  headers: { source: string; headers: { key: string; value: string }[] }[];
};

/** Cache-Control que a Vercel manda para este caminho (a última regra que casa vence) */
function cacheControl(caminho: string): string | undefined {
  let valor: string | undefined;
  for (const regra of vercel.headers) {
    if (!new RegExp(`^${regra.source}$`).test(caminho)) continue;
    const h = regra.headers.find((x) => x.key.toLowerCase() === 'cache-control');
    if (h) valor = h.value;
  }
  return valor;
}

describe('casca do COA: cache dos arquivos sem hash', () => {
  // todo js/css de /assets/ que alguma página do COA carrega
  const usados = [...new Set([...indexHtml.matchAll(/(?:src|href)="(assets\/[^"?]+\.(?:js|css))/g)].map((m) => `/${m[1]}`))];

  it('acha os arquivos da casca no index.html', () => {
    expect(usados).toContain('/assets/casca.js');
  });

  it.each(usados)('%s é conferido no servidor a cada abertura (max-age=0, must-revalidate)', (caminho) => {
    const valor = cacheControl(caminho) ?? '';
    expect(valor).toMatch(/max-age=0\b/);
    expect(valor).toMatch(/must-revalidate/);
    expect(valor).not.toMatch(/stale-while-revalidate|immutable/);
  });
});

describe('menu do Rastreamento', () => {
  it('todo botão do menu tem rota aceita pelo assets/casca.js', () => {
    const bloco = casca.match(/const RASTREAMENTO_ROTAS = \[([^\]]*)\]/);
    expect(bloco, 'não achei RASTREAMENTO_ROTAS em assets/casca.js').toBeTruthy();
    const rotas = [...bloco![1].matchAll(/'([^']+)'/g)].map((m) => m[1]);
    const botoes = [...new Set([...indexHtml.matchAll(/data-rastreamento="([^"]+)"/g)].map((m) => m[1]))];
    expect(botoes).toContain('cercas');
    for (const b of botoes) expect(rotas, `o botão "${b}" do index.html não tem rota no casca.js`).toContain(b);
  });
});
