/**
 * PDF georreferenciado ("geospatial PDF", ISO 32000-2 / extensão de georreferência da Adobe), o que o Avenza Maps, o
 * QGIS e o Acrobat leem: uma página com a imagem do layout e, para cada quadro de mapa, um Viewport (/VP) com a
 * medida /GEO — os quatro cantos do quadro em latitude e longitude e o sistema em que o desenho foi feito (Web
 * Mercator, EPSG:3857). Escrito à mão (sem biblioteca): um JPEG, uma página e a tabela de referências.
 */
import { mercToLonLat } from './projection';

/** Um quadro de mapa na página: retângulo em mm (origem no canto superior esquerdo) e o extent em Web Mercator (m). */
export interface QuadroGeo {
  mm: { x: number; y: number; w: number; h: number };
  merc: { oeste: number; sul: number; leste: number; norte: number };
  nome?: string;
}

export interface EntradaGeoPdf {
  /** a página inteira em JPEG */
  jpeg: Uint8Array;
  larguraPx: number;
  alturaPx: number;
  /** tamanho da página em mm */
  pagina: { w: number; h: number };
  quadros: QuadroGeo[];
  titulo?: string;
}

const PT_POR_MM = 72 / 25.4;

/** WKT do Web Mercator (como o GDAL escreve o EPSG:3857), em que o desenho do mapa é feito. */
export const WKT_3857 =
  'PROJCS["WGS 84 / Pseudo-Mercator",GEOGCS["WGS 84",DATUM["WGS_1984",SPHEROID["WGS 84",6378137,298.257223563]],' +
  'PRIMEM["Greenwich",0],UNIT["degree",0.0174532925199433]],PROJECTION["Mercator_1SP"],PARAMETER["central_meridian",0],' +
  'PARAMETER["scale_factor",1],PARAMETER["false_easting",0],PARAMETER["false_northing",0],UNIT["metre",1],' +
  'EXTENSION["PROJ4","+proj=merc +a=6378137 +b=6378137 +lat_ts=0 +lon_0=0 +x_0=0 +y_0=0 +k=1 +units=m +nadgrids=@null +wktext +no_defs"],' +
  'AUTHORITY["EPSG","3857"]]';

/** Texto PDF entre parênteses, com \, ( e ) escapados; só ASCII (o resto vira '?'). */
function textoPdf(s: string): string {
  return '(' + s.replace(/[^\x20-\x7E]/g, '?').replace(/([\\()])/g, '\\$1') + ')';
}

const n = (v: number, casas = 4) => {
  const t = v.toFixed(casas);
  return t.includes('.') ? t.replace(/0+$/, '').replace(/\.$/, '') : t;
};

/**
 * O dicionário Viewport de um quadro: BBox na página (pontos, origem embaixo à esquerda) e a medida GEO com os cantos
 * na ordem dos LPTS (embaixo-esq., em cima-esq., em cima-dir., embaixo-dir.), cada um como [latitude longitude].
 */
export function viewportGeo(q: QuadroGeo, paginaMm: { w: number; h: number }): string {
  const x1 = q.mm.x * PT_POR_MM;
  const x2 = (q.mm.x + q.mm.w) * PT_POR_MM;
  const y1 = (paginaMm.h - q.mm.y - q.mm.h) * PT_POR_MM;
  const y2 = (paginaMm.h - q.mm.y) * PT_POR_MM;
  const cantos: [number, number][] = [
    [q.merc.oeste, q.merc.sul],
    [q.merc.oeste, q.merc.norte],
    [q.merc.leste, q.merc.norte],
    [q.merc.leste, q.merc.sul],
  ];
  const gpts = cantos.map(([mx, my]) => {
    const [lon, lat] = mercToLonLat(mx, my);
    return `${n(lat, 8)} ${n(lon, 8)}`;
  });
  return (
    `<< /Type /Viewport /Name ${textoPdf(q.nome ?? 'Mapa')} /BBox [${n(x1)} ${n(y1)} ${n(x2)} ${n(y2)}] ` +
    `/Measure << /Type /Measure /Subtype /GEO /Bounds [0 0 0 1 1 1 1 0] /LPTS [0 0 0 1 1 1 1 0] ` +
    `/GPTS [${gpts.join(' ')}] /GCS << /Type /PROJCS /EPSG 3857 /WKT ${textoPdf(WKT_3857)} >> ` +
    `/PDU [/M /SQM /DEG] >> >>`
  );
}

/** Monta o arquivo PDF (bytes). */
export function montarGeoPdf(e: EntradaGeoPdf): Uint8Array<ArrayBuffer> {
  const W = e.pagina.w * PT_POR_MM;
  const H = e.pagina.h * PT_POR_MM;
  const enc = new TextEncoder();
  const partes: Uint8Array[] = [];
  let tamanho = 0;
  const offsets: number[] = [];
  const escrever = (b: Uint8Array | string) => {
    const bytes = typeof b === 'string' ? enc.encode(b) : b;
    partes.push(bytes);
    tamanho += bytes.length;
  };
  const objeto = (num: number, corpo: string) => {
    offsets[num] = tamanho;
    escrever(`${num} 0 obj\n${corpo}\nendobj\n`);
  };

  // a segunda linha, com bytes acima de 127, marca o arquivo como binário
  escrever('%PDF-1.7\n%âãÏÓ\n');
  objeto(1, '<< /Type /Catalog /Pages 2 0 R >>');
  objeto(2, '<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
  const vps = e.quadros.map((q) => viewportGeo(q, e.pagina)).join(' ');
  objeto(3, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${n(W)} ${n(H)}] /Resources << /XObject << /Im0 5 0 R >> >> /Contents 4 0 R${vps ? ` /VP [${vps}]` : ''} >>`);
  const conteudo = `q ${n(W)} 0 0 ${n(H)} 0 0 cm /Im0 Do Q`;
  objeto(4, `<< /Length ${conteudo.length} >>\nstream\n${conteudo}\nendstream`);
  offsets[5] = tamanho;
  escrever(`5 0 obj\n<< /Type /XObject /Subtype /Image /Width ${e.larguraPx} /Height ${e.alturaPx} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${e.jpeg.length} >>\nstream\n`);
  escrever(e.jpeg);
  escrever('\nendstream\nendobj\n');
  objeto(6, `<< /Title ${textoPdf(e.titulo ?? 'Mapa COA')} /Producer (COA WEB) /Creator (COA WEB - Mapas) >>`);

  const xref = tamanho;
  let tabela = `xref\n0 7\n0000000000 65535 f \n`;
  for (let i = 1; i <= 6; i++) tabela += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  escrever(tabela + `trailer\n<< /Size 7 /Root 1 0 R /Info 6 0 R >>\nstartxref\n${xref}\n%%EOF\n`);

  const saida = new Uint8Array(new ArrayBuffer(tamanho));
  let p = 0;
  for (const b of partes) {
    saida.set(b, p);
    p += b.length;
  }
  return saida;
}
