// Geometria dello scheletro intero visto di fronte, usata da Scheletro.astro e dalla copertina
// di "Ossa e muscoli". Le misure sono in "unità del corpo": asse del corpo a x = 0,
// sommità del cranio a y = 0, pianta dei piedi a y = 1000. scheletro(cx, alto, k) le porta
// nel disegno: x = cx + k·x, y = alto + k·y.
//
// Ogni osso è fatto di:
// - tratti: una linea centrale con uno spessore (ossa lunghe, costole, dita);
// - forme: figure chiuse (cranio, bacino, vertebre, teste delle ossa);
// - buchi: cavità disegnate sopra l'osso (orbite, naso, fori del bacino).
// Chi disegna mette prima i contorni di tutte le parti di un osso e poi l'interno,
// così le parti si fondono in un'unica sagoma.

type Punto = [number, number];

export interface Tratto {
  d: string;
  /** Spessore dell'osso, già in unità del disegno. */
  w: number;
}
export interface Osso {
  nome: string;
  tratti: Tratto[];
  forme: string[];
  buchi: string[];
}
export interface Organo {
  nome: 'cervello' | 'polmoni' | 'cuore';
  d: string;
}

const n = (v: number) => +v.toFixed(1);

/** Riflette un percorso rispetto all'asse del corpo (x → −x). */
export function specchio(d: string) {
  // I percorsi qui usano solo comandi assoluti con coppie di coordinate (M, L, C, Q) e H, V, Z.
  return d.replace(/([MLCQHV])([^MLCQHVZ]*)/g, (_, cmd: string, args: string) => {
    const nums = args.trim().split(/[\s,]+/).filter(Boolean).map(Number);
    if (cmd === 'V') return cmd + args;
    if (cmd === 'H') return cmd + nums.map((v) => -v).join(' ');
    return cmd + nums.map((v, i) => (i % 2 === 0 ? -v : v)).join(' ');
  });
}

const ellisse = (cx: number, cy: number, rx: number, ry: number) =>
  `M${cx - rx} ${cy}C${cx - rx} ${cy - ry * 0.55} ${cx - rx * 0.55} ${cy - ry} ${cx} ${cy - ry}C${cx + rx * 0.55} ${cy - ry} ${cx + rx} ${cy - ry * 0.55} ${cx + rx} ${cy}C${cx + rx} ${cy + ry * 0.55} ${cx + rx * 0.55} ${cy + ry} ${cx} ${cy + ry}C${cx - rx * 0.55} ${cy + ry} ${cx - rx} ${cy + ry * 0.55} ${cx - rx} ${cy}Z`;

const rettangolo = (x: number, y: number, w: number, h: number) => `M${x} ${y}H${x + w}V${y + h}H${x}Z`;

// ---------------------------------------------------------------------------------------------
// Le ossa in unità del corpo. Per le ossa doppie si scrive solo quella a sinistra nel disegno
// (il lato destro della persona, che ci guarda): l'altra si ottiene con specchio().

const vertebre = Array.from({ length: 26 }, (_, i) => {
  const y = 150 + i * 13.6;
  const w = 15 + (i / 25) * 17;
  return rettangolo(-w / 2, y, w, 10);
});

// Meno delle 12 paia vere, con spazi larghi: così dietro si vedono cuore e polmoni.
const costole: Tratto[] = [58, 76, 87, 92, 92, 88, 82, 74].map((a, i) => {
  const y = 204 + i * 22;
  return { d: `M-9 ${y}C-36 ${y + 2} ${-a} ${y + 4} ${-a - 4} ${y + 34}`, w: 5 };
});

const dita: Tratto[] = [
  { d: 'M-140 544L-152 584', w: 5 }, // pollice
  { d: 'M-133 550L-140 612', w: 4.5 },
  { d: 'M-127 552L-128 620', w: 4.5 },
  { d: 'M-121 552L-116 614', w: 4.5 },
  { d: 'M-115 548L-106 600', w: 4 },
];

/** La mandibola vista di fronte, con i due rami che salgono verso il cranio. */
export const MANDIBOLA =
  'M-42 90L-33 92L-30 110C-28 126 -16 134 0 134C16 134 28 126 30 110L33 92L42 90L40 106C40 128 24 146 0 146C-24 146 -40 128 -40 106Z';

const LATO: Osso[] = [
  { nome: 'clavicola', tratti: [{ d: 'M-10 186C-30 176 -52 188 -84 178', w: 9 }], forme: [], buchi: [] },
  {
    nome: 'omero',
    tratti: [{ d: 'M-95 204L-112 368', w: 15 }],
    forme: [ellisse(-92, 198, 15, 15), ellisse(-112, 372, 14, 10)],
    buchi: [],
  },
  {
    nome: 'avambraccio',
    tratti: [
      { d: 'M-118 384L-134 520', w: 7 },
      { d: 'M-106 384L-118 522', w: 7 },
    ],
    forme: [],
    buchi: [],
  },
  {
    nome: 'polso',
    tratti: [],
    forme: [ellisse(-120, 532, 6, 6), ellisse(-131, 531, 6, 6), ellisse(-140, 538, 5, 5), ellisse(-125, 543, 6, 5), ellisse(-114, 541, 5, 5)],
    buchi: [],
  },
  { nome: 'mano', tratti: dita, forme: [], buchi: [] },
  {
    nome: 'femore',
    tratti: [{ d: 'M-58 552L-80 568L-52 762', w: 15 }],
    forme: [ellisse(-56, 548, 14, 14), ellisse(-52, 772, 20, 12)],
    buchi: [],
  },
  { nome: 'rotula', tratti: [], forme: [ellisse(-52, 774, 9, 10)], buchi: [] },
  {
    nome: 'gamba',
    tratti: [
      { d: 'M-70 790L-66 946', w: 6 },
      { d: 'M-50 790L-47 948', w: 13 },
    ],
    forme: [ellisse(-52, 790, 18, 8), ellisse(-46, 950, 9, 7)],
    buchi: [],
  },
  {
    nome: 'piede',
    tratti: [],
    forme: ['M-38 950C-32 962 -34 982 -38 998L-82 1000C-84 986 -74 966 -64 952Z'],
    buchi: [],
  },
];

const CENTRO: Osso[] = [
  {
    nome: 'cranio',
    tratti: [],
    forme: ['M0 6C34 6 54 30 54 62C54 84 48 96 40 104L36 116L-36 116L-40 104C-48 96 -54 84 -54 62C-54 30 -34 6 0 6Z'],
    buchi: [ellisse(-21, 77, 15, 12), ellisse(21, 77, 15, 12), 'M0 88L-8 106L8 106Z'],
  },
  {
    nome: 'mandibola',
    tratti: [],
    forme: [MANDIBOLA],
    buchi: [],
  },
  { nome: 'colonna', tratti: [], forme: vertebre, buchi: [] },
  {
    nome: 'bacino',
    tratti: [],
    forme: [
      'M0 520C-14 508 -22 494 -26 482C-46 462 -80 456 -98 470C-108 482 -102 512 -86 532C-74 546 -64 556 -60 570C-56 588 -36 596 -12 590L12 590C36 596 56 588 60 570C64 556 74 546 86 532C102 512 108 482 98 470C80 456 46 462 26 482C22 494 14 508 0 520Z',
      'M-22 498L22 498L12 552L0 566L-12 552Z',
    ],
    buchi: [ellisse(-36, 572, 12, 9), ellisse(36, 572, 12, 9)],
  },
];

const COSTOLE: Osso = { nome: 'costole', tratti: [...costole, ...costole.map((t) => ({ ...t, d: specchio(t.d) }))], forme: [], buchi: [] };
const STERNO: Osso = { nome: 'sterno', tratti: [], forme: ['M-12 192H12L10 214L9 300L4 318L0 328L-4 318L-9 300L-10 214Z'], buchi: [] };

const doppio = (o: Osso): Osso => ({
  nome: o.nome,
  tratti: [...o.tratti, ...o.tratti.map((t) => ({ ...t, d: specchio(t.d) }))],
  forme: [...o.forme, ...o.forme.map(specchio)],
  buchi: [...o.buchi, ...o.buchi.map(specchio)],
});
const per = (nome: string) => doppio(LATO.find((o) => o.nome === nome)!);

/** Ordine di disegno: dietro la colonna, poi gli organi, le costole, lo sterno e il resto. */
const DIETRO = [CENTRO[2]];
const DAVANTI = [
  COSTOLE,
  STERNO,
  per('clavicola'),
  CENTRO[0],
  CENTRO[1],
  per('omero'),
  per('avambraccio'),
  per('polso'),
  per('mano'),
  CENTRO[3],
  per('femore'),
  per('gamba'),
  per('rotula'),
  per('piede'),
];

const ORGANI: Organo[] = [
  {
    nome: 'polmoni',
    d:
      'M-8 206C-30 200 -64 214 -76 260C-86 300 -86 340 -80 366C-60 372 -30 370 -12 362C-8 320 -6 250 -8 206Z' +
      specchio('M-8 206C-30 200 -64 214 -76 260C-86 300 -86 340 -80 366C-60 372 -30 370 -12 362C-8 320 -6 250 -8 206Z'),
  },
  { nome: 'cuore', d: 'M-4 280C-18 298 -14 334 18 358C44 348 62 324 56 300C50 280 26 272 10 282C6 276 0 274 -4 280Z' },
  {
    nome: 'cervello',
    d: 'M0 16C28 16 47 34 47 54C47 62 41 64 31 60C21 56 10 56 0 58C-10 56 -21 56 -31 60C-41 64 -47 62 -47 54C-47 34 -28 16 0 16Z',
  },
];

// ---------------------------------------------------------------------------------------------

/** Trasforma un percorso dalle unità del corpo alle unità del disegno. */
export function sposta(d: string, cx: number, alto: number, k: number) {
  return d.replace(/([MLCQHV])([^MLCQHVZ]*)/g, (_, cmd: string, args: string) => {
    const nums = args.trim().split(/[\s,]+/).filter(Boolean).map(Number);
    if (cmd === 'H') return cmd + nums.map((v) => n(cx + k * v)).join(' ');
    if (cmd === 'V') return cmd + nums.map((v) => n(alto + k * v)).join(' ');
    return cmd + nums.map((v, i) => (i % 2 === 0 ? n(cx + k * v) : n(alto + k * v))).join(' ');
  });
}

export function scheletro(cx: number, alto: number, k: number) {
  const osso = (o: Osso): Osso => ({
    nome: o.nome,
    tratti: o.tratti.map((t) => ({ d: sposta(t.d, cx, alto, k), w: n(t.w * k) })),
    forme: o.forme.map((d) => sposta(d, cx, alto, k)),
    buchi: o.buchi.map((d) => sposta(d, cx, alto, k)),
  });
  return {
    dietro: DIETRO.map(osso),
    davanti: DAVANTI.map(osso),
    organi: ORGANI.map((o) => ({ nome: o.nome, d: sposta(o.d, cx, alto, k) })),
    /** Un punto del corpo nel disegno (per etichette e mirini). */
    punto: ([x, y]: Punto): Punto => [n(cx + k * x), n(alto + k * y)],
  };
}
