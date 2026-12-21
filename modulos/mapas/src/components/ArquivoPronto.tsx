import { useEffect, useId, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { arquivoPronto, baixarDeEndereco, fecharArquivoPronto, ouvirArquivoPronto, podeCompartilhar, tamanhoLegivel } from '../lib/entrega';

/** imagens acima disto não são mostradas no painel (decodificar pesa na memória do celular) */
const MAX_BYTES_PREVIA = 30 * 1024 * 1024;

const semArquivo = () => null;

function IconeCompartilhar() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3v12" />
      <path d="m7 8 5-5 5 5" />
      <path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" />
    </svg>
  );
}

function IconeBaixar() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M5 21h14" />
    </svg>
  );
}

/**
 * Painel "Arquivo pronto" (celular e tablet): o arquivo gerado espera aqui até a pessoa tocar em
 * "Compartilhar ou salvar" (folha do aparelho: WhatsApp, Salvar imagem, Arquivos) ou em "Baixar".
 * Cada botão age dentro do próprio toque; a imagem fica à mostra para, em último caso, salvar
 * segurando o dedo nela. Ver src/lib/entrega.ts.
 */
export default function ArquivoPronto() {
  const arquivo = useSyncExternalStore(ouvirArquivoPronto, arquivoPronto, semArquivo);
  const [erro, setErro] = useState<string | null>(null);
  const [baixou, setBaixou] = useState(false);
  const idTitulo = useId();
  const caixaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setErro(null);
    setBaixou(false);
    if (!arquivo) return;
    const anterior = document.activeElement as HTMLElement | null;
    caixaRef.current?.focus();
    const tecla = (e: KeyboardEvent) => {
      if (e.key === 'Escape') fecharArquivoPronto();
    };
    window.addEventListener('keydown', tecla);
    return () => {
      window.removeEventListener('keydown', tecla);
      anterior?.focus?.();
    };
  }, [arquivo]);

  if (!arquivo) return null;

  const ehImagem = arquivo.blob.type.startsWith('image/');
  const mostraPrevia = ehImagem && arquivo.blob.size <= MAX_BYTES_PREVIA;
  const paraCompartilhar = new File([arquivo.blob], arquivo.nome, { type: arquivo.blob.type });
  const compartilha = podeCompartilhar(paraCompartilhar);

  const compartilhar = async () => {
    setErro(null);
    try {
      await navigator.share({ files: [paraCompartilhar], title: arquivo.nome });
    } catch (e) {
      // AbortError = a pessoa fechou a folha de compartilhar: não é erro
      if ((e as { name?: string } | null)?.name !== 'AbortError') {
        setErro('Não foi possível abrir o compartilhamento. Use o botão Baixar.');
      }
    }
  };

  const baixar = () => {
    setErro(null);
    baixarDeEndereco(arquivo.url, arquivo.nome);
    setBaixou(true);
  };

  return createPortal(
    <div
      className="modal-fundo folha-fundo"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) fecharArquivoPronto();
      }}
    >
      <div className="modal folha arquivo-pronto" role="dialog" aria-modal="true" aria-labelledby={idTitulo} tabIndex={-1} ref={caixaRef}>
        <div className="modal-cabecalho">
          <h2 id={idTitulo}>{ehImagem ? 'Mapa pronto' : 'Arquivo pronto'}</h2>
          <button type="button" className="modal-fechar" aria-label="Fechar" onClick={fecharArquivoPronto}>
            ×
          </button>
        </div>
        <div className="modal-corpo arquivo-pronto-corpo">
          {mostraPrevia && <img className="arquivo-pronto-previa" src={arquivo.url} alt="Prévia do arquivo gerado" decoding="async" />}
          <p className="arquivo-pronto-nome">
            <strong>{arquivo.nome}</strong>
            <span className="suave">{tamanhoLegivel(arquivo.blob.size)}</span>
          </p>
          <div className="arquivo-pronto-acoes">
            {compartilha && (
              <button type="button" className="botao botao-primario" onClick={() => void compartilhar()}>
                <IconeCompartilhar />
                Compartilhar ou salvar
              </button>
            )}
            <button type="button" className={`botao${compartilha ? '' : ' botao-primario'}`} onClick={baixar}>
              <IconeBaixar />
              Baixar no aparelho
            </button>
          </div>
          {erro && (
            <p className="status-erro" role="alert">
              {erro}
            </p>
          )}
          {baixou && (
            <p className="suave" role="status">
              Download pedido. Se o navegador perguntar, confirme; o arquivo vai para a pasta de downloads do aparelho.
            </p>
          )}
          {mostraPrevia && <p className="suave arquivo-pronto-dica">Não salvou? Segure o dedo na imagem acima e escolha salvar ou compartilhar.</p>}
        </div>
      </div>
    </div>,
    document.body,
  );
}
