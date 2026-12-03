// PDF georreferenciado (src/lib/geopdf.ts): estrutura do arquivo e os cantos de cada quadro de mapa.
import { describe, expect, it } from 'vitest';
import { montarGeoPdf, viewportGeo } from '../src/lib/geopdf';
import { lonLatToMerc } from '../src/lib/projection';

const [oeste, sul] = lonLatToMerc(-46.6, -8.95);
const [leste, norte] = lonLatToMerc(-46.45, -8.8);
const quadro = { mm: { x: 5, y: 4.4, w: 333, h: 288 }, merc: { oeste, sul, leste, norte }, nome: 'Mapa' };
const A3 = { w: 420, h: 297 };

describe('PDF georreferenciado', () => {
  it('o Viewport tem o retângulo do quadro em pontos (origem embaixo) e os cantos em latitude e longitude', () => {
    const vp = viewportGeo(quadro, A3);
    const k = 72 / 25.4;
    const bbox = /\/BBox \[([^\]]+)\]/.exec(vp)![1].split(' ').map(Number);
    expect(bbox[0]).toBeCloseTo(5 * k, 3);
    expect(bbox[1]).toBeCloseTo((297 - 4.4 - 288) * k, 3);
    expect(bbox[2]).toBeCloseTo(338 * k, 3);
    expect(bbox[3]).toBeCloseTo((297 - 4.4) * k, 3);
    const g = /\/GPTS \[([^\]]+)\]/.exec(vp)![1].split(' ').map(Number);
    // embaixo-esq., em cima-esq., em cima-dir., embaixo-dir.; cada um [lat lon]
    expect(g.map((x) => Math.round(x * 1e6) / 1e6)).toEqual([-8.95, -46.6, -8.8, -46.6, -8.8, -46.45, -8.95, -46.45]);
    expect(vp).toContain('/Subtype /GEO');
    expect(vp).toContain('/EPSG 3857');
  });

  it('o arquivo é um PDF com a imagem, um Viewport por quadro e a tabela de referências certa', () => {
    const jpeg = new Uint8Array([0xff, 0xd8, 0xff, 0xd9]);
    const bytes = montarGeoPdf({ jpeg, larguraPx: 10, alturaPx: 7, pagina: A3, quadros: [quadro, { ...quadro, nome: 'Bloco (2)' }], titulo: 'Mapa de variedades - NEBRASKA' });
    const texto = new TextDecoder('latin1').decode(bytes);
    expect(texto.startsWith('%PDF-1.7')).toBe(true);
    expect(texto.trimEnd().endsWith('%%EOF')).toBe(true);
    expect(texto.match(/\/Type \/Viewport/g)).toHaveLength(2);
    expect(texto).toContain('/Name (Bloco \\(2\\))');
    // cada entrada da xref aponta para o começo do seu objeto
    const xref = Number(/startxref\n(\d+)/.exec(texto)![1]);
    expect(texto.slice(xref, xref + 4)).toBe('xref');
    const entradas = texto.slice(xref).split('\n').slice(3, 9).map((l) => Number(l.slice(0, 10)));
    entradas.forEach((off, i) => expect(texto.slice(off, off + 7)).toBe(`${i + 1} 0 obj`));
    // o JPEG vai inteiro, do tamanho declarado
    expect(texto).toContain('/Filter /DCTDecode /Length 4 >>');
  });
});
