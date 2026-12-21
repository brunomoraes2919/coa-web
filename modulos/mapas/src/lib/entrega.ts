import { tipoDeAparelho, type TipoAparelho } from './aparelho';

/**
 * Entrega do arquivo gerado (mapa em PNG/PDF, tabela em CSV, shapes em ZIP).
 *
 * No computador o arquivo baixa direto. No celular e no tablet isso não funciona de forma confiável: o
 * mapa leva vários segundos para ser desenhado e, quando fica pronto, o navegador já não considera o
 * download uma resposta ao toque da pessoa. O Safari do iPhone e os navegadores embutidos barram ou
 * perdem downloads assim, e o Safari ainda pergunta "deseja baixar?" antes de ler o arquivo. Por isso,
 * ali, o arquivo pronto fica guardado e a pessoa toca em "Compartilhar ou salvar" ou "Baixar": cada
 * botão age dentro do próprio toque, que é o que esses navegadores exigem.
 */

export type ModoEntrega = 'direto' | 'painel';

export interface ArquivoPronto {
  blob: Blob;
  nome: string;
  /** endereço do arquivo na memória; vale enquanto o painel está aberto */
  url: string;
}

/**
 * Tempo entre o download e a liberação do endereço. O Safari só lê o arquivo depois que a pessoa
 * responde à pergunta dele; liberar em poucos segundos fazia o download falhar.
 */
export const TEMPO_PARA_LIBERAR_MS = 60_000;

export function modoDeEntrega(tipo: TipoAparelho = tipoDeAparelho()): ModoEntrega {
  return tipo === 'computador' ? 'direto' : 'painel';
}

let atual: ArquivoPronto | null = null;
const ouvintes = new Set<() => void>();

/** O arquivo esperando o toque da pessoa (celular e tablet); null quando não há. */
export function arquivoPronto(): ArquivoPronto | null {
  return atual;
}

/** O painel "Arquivo pronto" se inscreve aqui; devolve a função que cancela a inscrição. */
export function ouvirArquivoPronto(ouvinte: () => void): () => void {
  ouvintes.add(ouvinte);
  return () => {
    ouvintes.delete(ouvinte);
  };
}

function avisar(): void {
  ouvintes.forEach((o) => o());
}

function liberarDepois(url: string): void {
  setTimeout(() => URL.revokeObjectURL(url), TEMPO_PARA_LIBERAR_MS);
}

/** Dispara o download de um endereço. Chamar de dentro do toque/clique quando for no celular. */
export function baixarDeEndereco(url: string, nome: string): void {
  const a = document.createElement('a');
  a.href = url;
  a.download = nome;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

/**
 * Entrega o arquivo: download direto no computador; no celular/tablet guarda o arquivo e abre o
 * painel "Arquivo pronto". Sem o painel na tela (ninguém ouvindo), baixa direto mesmo assim.
 */
export function entregarArquivo(blob: Blob, nome: string, tipo: TipoAparelho = tipoDeAparelho()): void {
  const url = URL.createObjectURL(blob);
  if (modoDeEntrega(tipo) === 'direto' || ouvintes.size === 0) {
    baixarDeEndereco(url, nome);
    liberarDepois(url);
    return;
  }
  if (atual) liberarDepois(atual.url);
  atual = { blob, nome, url };
  avisar();
}

/** Fecha o painel. O endereço ainda vale por um tempo: um download recém-pedido pode estar lendo o arquivo. */
export function fecharArquivoPronto(): void {
  if (!atual) return;
  liberarDepois(atual.url);
  atual = null;
  avisar();
}

interface NavegadorQueCompartilha {
  share?: (dados: { files: File[]; title?: string }) => Promise<void>;
  canShare?: (dados: { files: File[] }) => boolean;
}

/** O navegador abre a folha de compartilhar do aparelho com este arquivo? (WhatsApp, Salvar imagem, Arquivos…) */
export function podeCompartilhar(
  arquivo: File,
  nav: NavegadorQueCompartilha | undefined = typeof navigator === 'undefined' ? undefined : (navigator as NavegadorQueCompartilha),
): boolean {
  if (!nav || typeof nav.share !== 'function' || typeof nav.canShare !== 'function') return false;
  try {
    return nav.canShare({ files: [arquivo] }) === true;
  } catch {
    return false;
  }
}

/** "244 KB", "1,5 MB", "12 MB". */
export function tamanhoLegivel(bytes: number): string {
  const kb = bytes / 1024;
  if (kb < 1000) return `${Math.max(1, Math.round(kb))} KB`;
  const mb = kb / 1024;
  return `${mb < 10 ? mb.toFixed(1).replace('.', ',') : Math.round(mb)} MB`;
}
