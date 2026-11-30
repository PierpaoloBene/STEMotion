# Organi condivisi

Illustrazioni SVG originali da riusare in tutti gli argomenti (guida di stile, §7):
uno stesso organo si disegna una volta sola.

Ogni componente produce un gruppo `<g>` da mettere dentro un `<svg>`. Tutti usano
lo **stesso sistema di riferimento**, così si possono combinare senza spostarli:

- corpo di profilo, rivolto verso **destra** (il viso è a destra);
- unità del disegno: da `x = 180` (nuca) a `x = 645` (punta del naso),
  da `y = 60` (sommità della testa) a `y = 1120` (addome);
- riferimenti utili: palato a `y ≈ 257`, ingresso dell'esofago a `y ≈ 432`,
  cardias a `(391, 934)`, cupola del diaframma a `y ≈ 888`.

I pezzi che si muovono hanno una classe e sono disegnati attorno al proprio perno,
così l'animazione li ruota o li sposta con un semplice `transform` CSS:

| Componente | Classi animabili | Perno |
|---|---|---|
| `Corpo` | — | — |
| `Polmoni` | `.polmone` | ilo `(437, 790)` |
| `Diaframma` | `.diaframma` (solo in verticale) | — |
| `BoccaFaringe` | `.lingua`, `.palato-molle` | lingua `(545, 396)`, palato molle `(445, 257)` |
| `Laringe` | `.laringe` (tutta), `.epiglottide`, `.corda-vocale--dietro`, `.corda-vocale--davanti` | epiglottide `(452, 398)`; corde vocali sulle pareti a `y = 444` (`scaleX(1.46)` le chiude) |
| `Esofago` | — | — |
| `Stomaco` | `.cardias__sx`, `.cardias__dx` | cardias `(391, 934)` |

## Vista frontale dell'addome

Gli organi della digestione hanno un secondo sistema di riferimento, il busto **visto di fronte**:

- la persona ci guarda, quindi il suo lato **destro è a sinistra** nel disegno (fegato, cieco, appendice);
- unità del disegno: busto da `x = 228` a `x = 572`, da `y = -20` (sotto il petto) a `y = 660` (bacino);
  si usa con `viewBox="0 0 800 640"`;
- riferimenti utili: ombelico `(400, 400)`, piloro `(386, 250)`, sbocco di bile e succo pancreatico
  nel duodeno `(343, 300)`, cieco `(298, 520)`, attacco dell'appendice `(310, 538)`.
- apparato urinario: rene destro (a sinistra nel disegno) con centro `(318, 270)`, rene sinistro `(482, 252)`,
  aorta a `x = 414`, vena cava a `x = 386`, collo della vescica `(400, 622)`, fine dell'uretra `(400, 666)`.

| Componente | Classi animabili | Note |
|---|---|---|
| `AddomeFronte` | — | pelle, diaframma, arcate delle costole |
| `Fegato` | — | con cistifellea e dotto della bile |
| `Pancreas` | — | con il dotto del succo pancreatico |
| `StomacoFronte` | `.piloro__su`, `.piloro__giu` | `translateY(∓6px)` apre il piloro |
| `IntestinoTenue` | `.duodeno`, `.anse` | tubi disegnati come tratti: crescono con lo zoom |
| `IntestinoCrasso` | `.appendice`, `.appendice__corpo`, `.appendice__parete` | slot `appendice`: asse lungo y, attacco in `(0, 0)`, punta a `y = 56` |
| `AppendiceInterno` | `.tappo`, `.batteri--1/2/3`, `.vasi`, `.pus`, `.crepa` | va nello slot `appendice`; tutto parte nascosto |
| `Villi` | — | riquadro al microscopio da `(60, 30)` a `(740, 610)` |
| `VasiAddome` | `.arteria-renale`, `.vena-renale` (con `.vaso__bordo` per il contorno) | aorta, vena cava, vasi dei reni e delle gambe |
| `Reni` | `.rene__urina`, `.uretere__urina` | reni in sezione con il bacinetto e gli ureteri; l'urina parte nascosta (`opacity: 0`), negli ureteri è un tratteggio da far scorrere con `stroke-dashoffset` (`pathLength="100"`) |
| `Vescica` | `.vescica`, `.vescica__urina`, `.sfintere__sx`, `.sfintere__dx`, `.uretra__urina` | `.vescica` si gonfia con `scale` attorno al collo (vuota `0.62`, piena `1`); `.vescica__urina` sale con `translateY` (`92px` vuota, `0` piena); `translateX(∓5px)` apre lo sfintere |
| `Nefrone` | `.nefrone__urina` | schema al microscopio da `(60, 30)` a `(740, 610)`: glomerulo `(222, 160)`, tubulo fino al dotto a `x = 680`, capillari rossi a `y = 330` e blu a `y = 430` |
| `ReneSezione` | `.rene-sezione__fuori`, `__midollare` (tutto ciò che sta dentro la corticale, per attenuarlo), `__glomeruli circle`, `__gocce circle`, `__calici-urina`, `__bacinetto-urina`, `__uretere-urina`, `__arterie` | un solo rene (il sinistro, ilo a sinistra) molto ingrandito e tagliato a metà, centro `(400, 320)`: capsula, corticale, piramidi, calici, bacinetto, seno renale. Tutto ciò che è elencato parte nascosto (`opacity: 0`); `__fuori` è il rene intero visto da fuori. Slot `interno` in "unità del rene" (centro `(0, 0)`, alto 120, come in `Reni`): la geometria e `schermo()` sono in `rene-sezione.ts` |

Ordine consigliato: `AddomeFronte`, `Pancreas`, `Fegato`, `IntestinoTenue`, `StomacoFronte`, `IntestinoCrasso`.
Per l'apparato urinario: `AddomeFronte`, `VasiAddome`, `Reni`, `Vescica` (gli organi della digestione, che stanno davanti, si lasciano fuori).

## Vista di profilo

Ordine consigliato: `Corpo`, `Polmoni`, `Diaframma`, `BoccaFaringe`, `Esofago`, `Laringe`, `Stomaco`.
I colori sono i token "Illustrazioni" di `src/styles/global.css`.

## Vista frontale del torace

`PolmoniFronte` disegna trachea, bronchi, albero dei bronchioli e polmoni visti **di fronte**, in un sistema di riferimento suo:

- la persona ci guarda: il polmone **destro** (più largo, con tre lobi) è **a sinistra** nel disegno; il sinistro ha l'incavo del cuore;
- unità del disegno: da `x = 160` a `x = 640`, da `y = 20` (inizio della trachea) a `y = 515` (fondo dei polmoni); si usa con `viewBox="0 0 800 600"`;
- riferimenti utili: biforcazione della trachea `(400, 230)`, fine del bronco destro `(336, 300)`, del sinistro `(474, 300)`.

| Componente | Classi animabili | Note |
|---|---|---|
| `PolmoniFronte` | `.fronte__trachea`, `.fronte__bronchi` (con `.fronte__tubo--bordo` per il contorno), `.fronte__ramo` | ogni ramo dei bronchioli ha `pathLength="1"` e la variabile `--livello` (1–4, dal più grosso): cresce con `stroke-dasharray: 1` e `stroke-dashoffset` da 1 a 0 |

## Ossa e muscoli

Le ossa di `Scheletro` e `Braccio` sono disegnate con `Osso` (geometria in `scheletro.ts`): ogni osso è un gruppo
`.osso` con `data-osso="<nome>"`, fatto di tratti (una linea con uno spessore), forme chiuse e buchi; prima si disegna
il contorno di tutte le parti, poi l'interno, così le parti si fondono in una sola sagoma. Lo stile comune (`.ossa`)
è in `src/styles/global.css`. Per **evidenziare** un osso si danno al suo gruppo `--bordo-osso: var(--accento)` e
`--spessore-bordo: 8px`.

### Lo scheletro di fronte

`Scheletro` disegna lo scheletro intero visto di fronte. Come nelle altre viste di fronte, la persona ci guarda:
il suo lato destro è a sinistra nel disegno.

- unità del corpo: asse a `x = 0`, sommità del cranio a `y = 0`, pianta dei piedi a `y = 1000`;
  le props `x`, `y`, `scala` lo mettono nel disegno (di base asse a `x = 250`, cranio a `y = 20`, scala `0.56`:
  alto 560 in un `viewBox="0 0 800 600"`); `scheletro(x, y, scala).punto([x, y])` porta un punto del corpo nel disegno;
- riferimenti utili (unità del corpo): cranio fino a `y ≈ 116`, mandibola fino a `146`, sterno da `192` a `328`,
  costole da `204` a `~390`, bacino da `456` a `596`, testa del femore `(±56, 548)`, ginocchio `(±52, 772)`, polso `(±128, 536)`;
- ossa (`data-osso`): `colonna`, `costole`, `sterno`, `clavicola`, `cranio`, `mandibola`, `omero`, `avambraccio`,
  `polso`, `mano`, `bacino`, `femore`, `gamba`, `rotula`, `piede` (le ossa doppie sono un solo gruppo con i due lati);
- `.scheletro__cervello`, `.scheletro__polmoni`, `.scheletro__cuore`: organi protetti dalle ossa, disegnati dietro le
  costole (il cervello sopra il cranio, come in sezione). Sono sempre visibili: l'animazione li nasconde con `opacity`.
- `MANDIBOLA`, `sposta()` e `specchio()` di `scheletro.ts` servono per disegnare un osso da solo, ingrandito.

### Il braccio di lato

`Braccio` disegna scapola, omero, ulna, radio, mano, bicipite e tricipite visti di lato, con la persona rivolta a
**destra** (il bicipite è davanti all'omero, a destra; il tricipite dietro). Coordinate direttamente nel disegno
`800 × 600`; geometria e stati in `braccio.ts`.

| Classe animabile | Perno | Come si muove |
|---|---|---|
| `.braccio__avambraccio` | gomito `(240, 300)` | disegnato orizzontale verso destra: `rotate(φ)` lo piega (φ < 0 in su). `ANGOLI` ha tre stati: `riposo` 20°, `piegato` −40°, `disteso` 72° |
| `.braccio__muscolo--bicipite`, `--tricipite` | origine sulla scapola (`MUSCOLI[nome].origine`) | disegnati in "unità del muscolo" (da `(0, 0)` a `(1, 0)`): `trasformaMuscolo(nome, φ)` dà la trasformazione che li fa arrivare all'avambraccio, più corti e grossi quando si contraggono |

Dentro ogni muscolo: `.braccio__pancia` (il ventre rosso) e `.braccio__tendine` (i due tendini).
Per un punto dell'avambraccio nel disegno: `suAvambraccio([x, y], φ)`.
