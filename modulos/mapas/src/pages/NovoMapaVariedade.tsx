import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { repo } from '../data';
import Aviso, { mensagemDeErro } from '../components/Aviso';
import AtualizarPlantio from '../components/AtualizarPlantio';
import Carregando from '../components/Carregando';
import PreviaLayout from '../components/editor/PreviaLayout';
import PainelTextos from '../components/editor/PainelTextos';
import SecaoFazenda from '../components/editor/SecaoFazenda';
import TabelaVariedades from '../components/editor/TabelaVariedades';
import CadastroPopulacao from '../components/editor/CadastroPopulacao';
import { usePopulacao } from '../components/editor/usePopulacao';
import { SecaoAparencia } from '../components/editor/SecaoAparencia';
import { useCadastros, useLogo } from '../components/editor/hooks';
import { useCoresVariedade } from '../components/editor/useCoresVariedade';
import { useNomesComerciais } from '../components/editor/useNomesComerciais';
import { useMapaPlantio, useTalhoesEPlantio } from '../components/editor/usePlantioMapa';
import { usePreSelecaoCoa } from '../components/editor/usePreSelecaoCoa';
import '../components/editor/editor.css';
import { aparenciaDoMapaSalvo, layoutPadrao } from '../lib/editor';
import { editarTexto } from '../lib/editorRegras';
import { fazendasDoCoa } from '../lib/embed';
import { baixarArquivo, DPI_OPCOES, DPI_PADRAO, gerarCopiaHistorico, gerarPdfGeo, gerarPng, nomeArquivoMapa } from '../lib/exportar';
import { DPI_HISTORICO, identidadeMapa, type ModoSalvar } from '../lib/historico';
import type { LayoutConfig, LayoutTextos, MapaSalvo, Palette } from '../lib/types';
import { chavesPimsDoMapa, coresDasFeicoes, feicoesDoMapa, resumoDoMapaVariedade, resumoVariedades, semNomeNoMapa, textosAutomaticosVariedade } from '../lib/variedades';
import { composicaoDe, extentsDosQuadros, TILES, type RenderInput } from '../render';
import Rotulo from '../components/editor/Rotulo';

type Aparencia = Omit<LayoutConfig, 'textos'>;
/** o mapa de variedade não usa escala de cores de chuva */
const PALETA_VAZIA: Palette = { id: 'variedade', nome: 'Variedade', classes: [] };
const SEM_SITUACAO = new Map();

/** Novo mapa de variedade (e mapa de variedade salvo, em /variedades/:id). */
export default function NovoMapaVariedade() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { fazendas, safras, erro: erroCadastros } = useCadastros();
  const [fazendaId, setFazendaId] = useState('');
  const [safraId, setSafraId] = useState('');
  const [setores, setSetores] = useState<string[] | null>(null);
  const [aparencia, setAparencia] = useState<Aparencia>(() => {
    const { textos: _t, ...resto } = layoutPadrao();
    return { ...resto, mostrarValoresPics: false };
  });
  const [editados, setEditados] = useState<Partial<LayoutTextos>>({});
  const [dpi, setDpi] = useState<number>(DPI_PADRAO);
  const [ocupado, setOcupado] = useState<string | null>(null);
  const [erro, setErro] = useState<string | null>(null);
  const [sucesso, setSucesso] = useState<string | null>((location.state as { msg?: string } | null)?.msg ?? null);
  const [avisosRender, setAvisosRender] = useState<string[]>([]);
  const [mapaAtual, setMapaAtual] = useState<MapaSalvo | null>(null);
  const abertoRef = useRef<string | null>(null);
  const logo = useLogo();

  const fazenda = fazendas?.find((f) => f.id === fazendaId) ?? null;
  const safra = safras.find((s) => s.id === safraId) ?? null;
  const plantio = useTalhoesEPlantio(fazendaId, safraId, fazenda, safra);
  const { talhoes, carregando, erro: erroTalhoes } = plantio;
  const { setoresDisponiveis, talhoesUsados, areasUsadas, situacao: sitPlantio } = useMapaPlantio(plantio, setores);

  // Reabrir um mapa de variedade salvo (/variedades/:id); um de chuva vai para /mapas/:id
  useEffect(() => {
    if (!id || abertoRef.current === id) return;
    let ativo = true;
    repo()
      .obterMapa(id)
      .then((m) => {
        if (!ativo) return;
        if (!m) return setErro('Mapa não encontrado no histórico.');
        if (m.tipo !== 'variedade') return navigate(`/mapas/${m.id}`, { replace: true });
        abertoRef.current = m.id;
        setMapaAtual(m);
        setFazendaId(m.fazendaId);
        setSafraId(m.safraId ?? '');
        setSetores(m.config.setores ?? null);
        setAparencia(aparenciaDoMapaSalvo(m.config));
        setEditados(m.config.textosEditados ?? m.config.textos);
      })
      .catch((e) => ativo && setErro(`Não foi possível abrir o mapa: ${mensagemDeErro(e)}`));
    return () => {
      ativo = false;
    };
  }, [id, navigate]);

  const feicoes = useMemo(() => feicoesDoMapa(talhoesUsados, areasUsadas, plantio.efetivos, plantio.pims), [talhoesUsados, areasUsadas, plantio.efetivos, plantio.pims]);
  const fixas = mapaAtual?.config.coresVariedade ?? null;
  const { cores, aviso: avisoCores } = useCoresVariedade(feicoes, fixas);
  // nome comercial do cadastro de Variedades: "Nome comercial (nome do PIMS)" na legenda, na tabela e no mapa salvo
  const { lista: variedadesPims, comerciais } = useNomesComerciais();
  // sementes por metro e população da fazenda e safra (cadastro na seção 2; saem na tabela da legenda)
  const chavesPims = useMemo(() => chavesPimsDoMapa(fazenda, safra), [fazenda, safra]);
  const { mapa: populacao, erro: erroPopulacao, recarregar: recarregarPopulacao } = usePopulacao(chavesPims);
  const resumo = useMemo(() => (cores ? resumoVariedades(feicoes, cores, comerciais, populacao) : null), [feicoes, cores, comerciais, populacao]);
  // só avisa depois de ler o cadastro (sem ele, ou sem a tabela, o mapa segue com os nomes do PIMS)
  const semNome = useMemo(() => (resumo && variedadesPims && variedadesPims.length ? semNomeNoMapa(resumo, comerciais) : []), [resumo, variedadesPims, comerciais]);

  const automaticos = useMemo(
    () => textosAutomaticosVariedade({ fazenda: fazenda?.nome ?? '', safra, setores, hoje: new Date() }),
    [fazenda, safra, setores],
  );
  const textos: LayoutTextos = { ...automaticos, ...editados };

  const renderInput: RenderInput | null = useMemo(() => {
    // mapa de variedade = fazenda e safra (sem safra não há plantio do PIMS: tudo sairia "Sem variedade")
    if (!safraId || !talhoesUsados.length || !resumo) return null;
    const usadas = Object.fromEntries(resumo.itens.filter((i) => i.chave && !i.naoPlantado).map((i) => [i.chave, i.cor]));
    return {
      config: { ...aparencia, textos, setores, textosEditados: editados, coresVariedade: usadas },
      palette: PALETA_VAZIA,
      grid: null,
      talhoes: talhoesUsados,
      situacoes: SEM_SITUACAO,
      areasCultura: areasUsadas,
      plantioGeradoEm: plantio.geradoEm,
      resumo: null,
      nomeSafra: safra?.nome ?? '',
      pics: [],
      logo,
      tiles: aparencia.mapaBase === 'nenhum' ? null : TILES[aparencia.mapaBase],
      variedades: { cores: coresDasFeicoes(feicoes, resumo), resumo },
    };
    // textos é derivado de automaticos + editados
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [aparencia, automaticos, editados, setores, safraId, talhoesUsados, areasUsadas, plantio.geradoEm, safra, logo, feicoes, resumo]);

  const extentEfetivo = useMemo(() => {
    if (!renderInput) return null;
    const comp = composicaoDe(renderInput);
    return comp.quadros.length === 1 ? extentsDosQuadros(renderInput, comp)[0] : null;
  }, [renderInput]);

  const trocarFazenda = (idF: string) => {
    setFazendaId(idF);
    setSetores(null);
    setAparencia((a) => ({ ...a, extent: null }));
  };
  const coa = usePreSelecaoCoa(fazendas, fazendaId, !id, trocarFazenda);
  const trocarSetores = (novos: string[] | null) => {
    setSetores(novos);
    setAparencia((a) => ({ ...a, extent: null }));
  };

  const nomeArquivo = nomeArquivoMapa(textos.fazenda || 'fazenda', textos.safra, 'png', 'MAPA_VARIEDADE');

  const baixar = async () => {
    if (!renderInput) return;
    setErro(null);
    setOcupado(`Gerando PNG em ${dpi} dpi…`);
    try {
      const { blob, avisos } = await gerarPng(renderInput, dpi);
      setAvisosRender(avisos);
      baixarArquivo(blob, nomeArquivo);
    } catch (e) {
      setErro(`Falha ao gerar o PNG: ${mensagemDeErro(e)}`);
    } finally {
      setOcupado(null);
    }
  };

  /** PDF georreferenciado (Avenza Maps, QGIS): a mesma página do PNG, com as coordenadas de cada quadro do mapa. */
  const baixarPdf = async () => {
    if (!renderInput) return;
    setErro(null);
    setOcupado(`Gerando PDF georreferenciado em ${dpi} dpi…`);
    try {
      const { blob, avisos } = await gerarPdfGeo(renderInput, dpi, `${textos.titulo} - ${textos.fazenda} ${textos.safra}`.trim());
      setAvisosRender(avisos);
      baixarArquivo(blob, nomeArquivo.replace(/\.png$/, '.pdf'));
    } catch (e) {
      setErro(`Falha ao gerar o PDF: ${mensagemDeErro(e)}`);
    } finally {
      setOcupado(null);
    }
  };

  const salvar = async (modo: ModoSalvar) => {
    if (!renderInput || !resumo || !fazenda) return;
    setErro(null);
    setOcupado('Salvando no histórico…');
    try {
      const { imagem, miniatura, avisos } = await gerarCopiaHistorico(renderInput, DPI_HISTORICO);
      setAvisosRender(avisos);
      const m: MapaSalvo = {
        ...identidadeMapa(modo, mapaAtual, new Date(), () => crypto.randomUUID()),
        tipo: 'variedade',
        fazendaId: fazenda.id,
        safraId: safra?.id ?? null,
        titulo: `${fazenda.nome} · ${textos.safra || 'sem safra'}`,
        periodoInicio: null,
        periodoFim: null,
        config: renderInput.config,
        pics: [],
        resumo: resumoDoMapaVariedade(resumo),
        pngPath: null,
        thumbPath: null,
      };
      const salvo = await repo().salvarMapa(m, imagem, miniatura);
      const copia = !!mapaAtual && salvo.id !== mapaAtual.id;
      abertoRef.current = salvo.id;
      setMapaAtual(salvo);
      const msg = copia ? 'Salvo como um novo mapa no histórico (o anterior continua lá).' : mapaAtual ? 'Mapa atualizado no histórico.' : 'Mapa salvo no histórico.';
      setSucesso(msg);
      if (!id) navigate(`/variedades/${salvo.id}`, { replace: true, state: { msg } });
      else if (copia) navigate(`/variedades/${salvo.id}`);
    } catch (e) {
      setErro(`Não foi possível salvar: ${mensagemDeErro(e)}`);
    } finally {
      setOcupado(null);
    }
  };

  if (!fazendas) return <Carregando texto="Carregando cadastros…" />;

  const pronto = !!renderInput && !ocupado;
  const dicaBotoes = pronto ? undefined : ocupado ? 'Aguarde terminar' : 'Escolha a fazenda e a safra';
  const avisos = [...(avisoCores ? [avisoCores] : []), ...avisosRender];

  return (
    <div className="pagina pagina-editor">
      <AtualizarPlantio />
      <div className="pagina-cabecalho">
        <div>
          <h1>{id ? 'Editar mapa de variedade' : 'Novo mapa de variedade'}</h1>
          <p className="subtitulo">Plantio do PIMS → cada talhão na cor da sua variedade → layout COA em PNG ou PDF georreferenciado</p>
        </div>
        <div className="linha editor-topo-acoes">
          <label className="linha editor-dpi" title={`Resolução do PNG e do PDF baixados (a cópia do histórico é sempre JPEG em ${DPI_HISTORICO} dpi)`}>
            <select value={dpi} onChange={(e) => setDpi(Number(e.target.value))} aria-label="Resolução do PNG e do PDF baixados">
              {DPI_OPCOES.map((d) => (
                <option key={d} value={d}>
                  {d} dpi{d === DPI_PADRAO ? ' (padrão)' : ''}
                </option>
              ))}
            </select>
          </label>
          <div className="editor-acoes">
            {id ? (
              <>
                <button type="button" className="botao" disabled={!pronto || !mapaAtual} title={dicaBotoes ?? 'Regrava este mapa no histórico (mantém a data de criação)'} onClick={() => void salvar('atualizar')}>
                  <Rotulo cheio="Atualizar este mapa" curto="Atualizar" />
                </button>
                <button type="button" className="botao" disabled={!pronto} title={dicaBotoes ?? 'Guarda como outro mapa; este continua no histórico como está'} onClick={() => void salvar('novo')}>
                  <Rotulo cheio="Salvar como novo" curto="Salvar cópia" />
                </button>
              </>
            ) : (
              <button type="button" className="botao" disabled={!pronto} title={dicaBotoes} onClick={() => void salvar('novo')}>
                <Rotulo cheio="Salvar no histórico" curto="Salvar" />
              </button>
            )}
            <button
              type="button"
              className="botao"
              disabled={!pronto}
              title={dicaBotoes ?? 'PDF com as coordenadas do mapa: abre no Avenza Maps (mostra onde você está no talhão), no QGIS e no Acrobat'}
              onClick={() => void baixarPdf()}
            >
              <Rotulo cheio="Baixar PDF georreferenciado" curto="Baixar PDF" />
            </button>
            <button type="button" className="botao botao-primario" disabled={!pronto} title={dicaBotoes} onClick={() => void baixar()}>
              Baixar PNG
            </button>
          </div>
        </div>
      </div>

      {[erroCadastros, erroTalhoes, erro].filter(Boolean).map((m, i) => (
        <Aviso key={i} tipo="erro">
          {m}
        </Aviso>
      ))}
      {sucesso && (
        <Aviso tipo="sucesso" onFechar={() => setSucesso(null)}>
          {sucesso}
        </Aviso>
      )}
      {semNome.length > 0 && (
        <Aviso tipo="alerta" titulo={semNome.length === 1 ? 'Variedade sem nome comercial' : `${semNome.length} variedades sem nome comercial`}>
          <p>
            {semNome.slice(0, 8).join(', ')}
            {semNome.length > 8 ? ` e mais ${semNome.length - 8}` : ''}: no mapa {semNome.length === 1 ? 'ela sai' : 'elas saem'} só com o nome do PIMS.{' '}
            <Link to="/variedades/nomes">Cadastrar o nome comercial</Link>
          </p>
        </Aviso>
      )}
      {avisos.length > 0 && (
        <Aviso tipo="alerta" titulo="Atenção">
          <ul>
            {avisos.map((a, i) => (
              <li key={i}>{a}</li>
            ))}
          </ul>
        </Aviso>
      )}

      <div className="editor">
        <div className="editor-lado">
          <SecaoFazenda
            fazendas={fazendasDoCoa(fazendas, coa, fazendaId)}
            coa={coa}
            safras={safras}
            fazendaId={fazendaId}
            safraId={safraId}
            onFazenda={trocarFazenda}
            onSafra={setSafraId}
            carregando={carregando}
            totalTalhoes={talhoes.length}
            plantio={{ ...plantio, contagem: sitPlantio.contagem, usaAreas: areasUsadas.length > 0 }}
            setoresDisponiveis={setoresDisponiveis}
            setores={setores}
            onSetores={trocarSetores}
            modo="variedade"
          />

          <section className="cartao pilha">
            <h2>2. Variedades</h2>
            {fazendaId && safraId && resumo ? (
              <>
                <TabelaVariedades resumo={resumo} feicoes={feicoes} nomeArquivo={nomeArquivo.replace(/\.png$/, '_TALHOES.csv')} geradoEm={plantio.geradoEm} comerciais={comerciais} />
                <CadastroPopulacao resumo={resumo} chaves={chavesPims} gravados={populacao} erroLeitura={erroPopulacao} onSalvo={recarregarPopulacao} />
              </>
            ) : (
              <p className="suave">{fazendaId && safraId ? 'Lendo as cores das variedades…' : 'Escolha a fazenda e a safra.'}</p>
            )}
          </section>

          <section className="cartao pilha">
            <h2>3. Textos do layout</h2>
            <PainelTextos
              textos={textos}
              editados={editados}
              onChange={(campo, valor) => setEditados((e) => editarTexto(e, automaticos, campo, valor))}
              onRestaurar={() => setEditados({})}
            />
          </section>

          <section className="cartao pilha">
            <h2>4. Aparência</h2>
            <SecaoAparencia modo="variedade" config={aparencia} onChange={(p) => setAparencia((a) => ({ ...a, ...p }))} paletaAutomatica={null} />
          </section>
        </div>

        <div className="editor-principal">
          <section className="cartao">
            <PreviaLayout
              input={renderInput}
              extent={extentEfetivo}
              automatico={aparencia.extent === null}
              onExtentChange={(ext) => setAparencia((a) => ({ ...a, extent: ext }))}
              ocupado={ocupado}
              onAvisos={setAvisosRender}
              vazio="Escolha a fazenda e a safra para ver o mapa."
            />
          </section>
        </div>
      </div>
    </div>
  );
}
