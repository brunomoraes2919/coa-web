import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  arquivoPronto,
  entregarArquivo,
  fecharArquivoPronto,
  modoDeEntrega,
  ouvirArquivoPronto,
  podeCompartilhar,
  tamanhoLegivel,
  TEMPO_PARA_LIBERAR_MS,
} from '../src/lib/entrega';

/** `document` e `URL` de mentira: os testes rodam em node. */
function ambiente() {
  const cliques: { href: string; download: string }[] = [];
  const revogadas: string[] = [];
  let n = 0;
  vi.stubGlobal('document', {
    createElement: () => {
      const a = { href: '', download: '', click: () => cliques.push({ href: a.href, download: a.download }), remove: () => {} };
      return a;
    },
    body: { appendChild: () => {} },
  });
  vi.stubGlobal('URL', { createObjectURL: () => `blob:teste/${++n}`, revokeObjectURL: (u: string) => revogadas.push(u) });
  return { cliques, revogadas };
}

describe('entrega do arquivo gerado (baixar no computador, guardar para o toque no celular)', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => {
    fecharArquivoPronto();
    vi.runAllTimers();
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('computador baixa direto; celular e tablet abrem o painel "Arquivo pronto"', () => {
    expect(modoDeEntrega('computador')).toBe('direto');
    expect(modoDeEntrega('movel')).toBe('painel');
    expect(modoDeEntrega('ios')).toBe('painel');
  });

  it('no computador o download sai na hora e o endereço só é liberado bem depois (5 s era pouco no Safari)', () => {
    const { cliques, revogadas } = ambiente();
    entregarArquivo(new Blob(['x']), 'MAPA.png', 'computador');
    expect(cliques).toEqual([{ href: 'blob:teste/1', download: 'MAPA.png' }]);
    expect(arquivoPronto()).toBeNull();
    vi.advanceTimersByTime(30_000);
    expect(revogadas).toEqual([]);
    vi.advanceTimersByTime(TEMPO_PARA_LIBERAR_MS);
    expect(revogadas).toEqual(['blob:teste/1']);
  });

  it('no celular nada é baixado sozinho: o arquivo fica guardado, com o endereço vivo, até a pessoa tocar', () => {
    const { cliques, revogadas } = ambiente();
    const avisos: (string | null)[] = [];
    const parar = ouvirArquivoPronto(() => avisos.push(arquivoPronto()?.nome ?? null));
    const blob = new Blob(['abc'], { type: 'image/png' });
    entregarArquivo(blob, 'MAPA.png', 'movel');
    expect(cliques).toEqual([]);
    expect(arquivoPronto()).toMatchObject({ nome: 'MAPA.png', url: 'blob:teste/1', blob });
    expect(avisos).toEqual(['MAPA.png']);
    vi.advanceTimersByTime(10 * 60_000);
    expect(revogadas).toEqual([]); // enquanto o painel está aberto o endereço continua valendo
    fecharArquivoPronto();
    expect(arquivoPronto()).toBeNull();
    expect(avisos).toEqual(['MAPA.png', null]);
    vi.advanceTimersByTime(TEMPO_PARA_LIBERAR_MS);
    expect(revogadas).toEqual(['blob:teste/1']);
    parar();
  });

  it('um arquivo novo substitui o anterior e libera o endereço dele', () => {
    const { revogadas } = ambiente();
    const parar = ouvirArquivoPronto(() => {});
    entregarArquivo(new Blob(['a']), 'A.png', 'ios');
    entregarArquivo(new Blob(['b']), 'B.csv', 'ios');
    expect(arquivoPronto()?.nome).toBe('B.csv');
    vi.advanceTimersByTime(TEMPO_PARA_LIBERAR_MS);
    expect(revogadas).toEqual(['blob:teste/1']);
    parar();
  });

  it('sem o painel montado na tela, o celular cai no download direto (nunca fica sem resposta)', () => {
    const { cliques } = ambiente();
    entregarArquivo(new Blob(['x']), 'MAPA.png', 'movel');
    expect(cliques).toHaveLength(1);
    expect(arquivoPronto()).toBeNull();
  });

  it('compartilhar: só quando o navegador aceita arquivos desse tipo', () => {
    const arquivo = { name: 'MAPA.png' } as File;
    expect(podeCompartilhar(arquivo, undefined)).toBe(false);
    expect(podeCompartilhar(arquivo, {})).toBe(false);
    expect(podeCompartilhar(arquivo, { share: async () => {}, canShare: () => true })).toBe(true);
    expect(podeCompartilhar(arquivo, { share: async () => {}, canShare: () => false })).toBe(false);
    expect(
      podeCompartilhar(arquivo, {
        share: async () => {},
        canShare: () => {
          throw new Error('quebrou');
        },
      }),
    ).toBe(false);
  });

  it('tamanho do arquivo em texto', () => {
    expect(tamanhoLegivel(900)).toBe('1 KB');
    expect(tamanhoLegivel(250_000)).toBe('244 KB');
    expect(tamanhoLegivel(1_572_864)).toBe('1,5 MB');
    expect(tamanhoLegivel(12_582_912)).toBe('12 MB');
  });
});
