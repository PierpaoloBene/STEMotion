// Geometria del braccio visto di lato (Braccio.astro): spalla, omero, gomito, avambraccio,
// bicipite e tricipite. La persona guarda a destra: il bicipite è davanti all'omero (a destra),
// il tricipite dietro (a sinistra). Coordinate nel disegno 800 × 600.
//
// L'avambraccio è disegnato orizzontale, verso destra, attorno al gomito: l'animazione lo ruota
// di un angolo φ (gradi, positivo = verso il basso). Ogni muscolo va dal suo attacco fisso (sulla
// scapola) al suo attacco mobile (sull'avambraccio); trasformaMuscolo() calcola come allungarlo,
// accorciarlo e ingrossarlo per un dato angolo del gomito.

type Punto = [number, number];

export const GOMITO: Punto = [240, 300];

/** Angoli dell'avambraccio per i tre stati del braccio. */
export const ANGOLI = { riposo: 20, piegato: -40, disteso: 72 } as const;

interface Muscolo {
  /** Attacco sulla scapola, nel disegno. */
  origine: Punto;
  /** Attacco sull'avambraccio, nelle coordinate dell'avambraccio (gomito in (0, 0)). */
  inserzione: Punto;
  /** Spessore massimo a riposo. */
  spessore: number;
  /** +1: la pancia sporge verso le y negative del muscolo (per un muscolo che scende vuol dire a destra, davanti); −1 dalla parte opposta. */
  lato: 1 | -1;
}

export const MUSCOLI: Record<'bicipite' | 'tricipite', Muscolo> = {
  // Il bicipite si attacca sopra la spalla e sul radio, appena oltre il gomito.
  bicipite: { origine: [262, 50], inserzione: [30, -18], spessore: 54, lato: 1 },
  // Il tricipite si attacca dietro la spalla e sull'olecrano, la punta del gomito.
  tricipite: { origine: [218, 92], inserzione: [-28, -2], spessore: 58, lato: -1 },
};

const rad = (g: number) => (g * Math.PI) / 180;
const n = (v: number) => +v.toFixed(2);

/** Un punto dell'avambraccio nel disegno, con il gomito piegato di φ gradi. */
export function suAvambraccio([x, y]: Punto, φ: number): Punto {
  const c = Math.cos(rad(φ));
  const s = Math.sin(rad(φ));
  return [GOMITO[0] + x * c - y * s, GOMITO[1] + x * s + y * c];
}

function lunghezza(m: Muscolo, φ: number) {
  const [x, y] = suAvambraccio(m.inserzione, φ);
  return Math.hypot(x - m.origine[0], y - m.origine[1]);
}

/**
 * Trasformazione CSS del muscolo (disegnato in "unità del muscolo": da (0, 0) a (1, 0), pancia
 * verso y negativi, spessore 1) dentro un gruppo già spostato sulla sua origine.
 * Quando si accorcia il muscolo si ingrossa, quando si allunga si assottiglia.
 */
export function trasformaMuscolo(nome: keyof typeof MUSCOLI, φ: number) {
  const m = MUSCOLI[nome];
  const [x, y] = suAvambraccio(m.inserzione, φ);
  const L = Math.hypot(x - m.origine[0], y - m.origine[1]);
  const angolo = (Math.atan2(y - m.origine[1], x - m.origine[0]) * 180) / Math.PI;
  const T = m.spessore * (lunghezza(m, ANGOLI.riposo) / L) ** 2;
  return `rotate(${n(angolo)}deg) scale(${n(L)}, ${n(m.lato * T)})`;
}
