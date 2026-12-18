# VALMORI®

**Swiss Private Fiduciary & Cross-Border Wealth Architecture**

A private fiduciary house for families and holdings between Northern Italy and Switzerland. Milano · Aosta · Lugano · Genève · Zürich.

Built with the Next.js App Router, TypeScript, and GSAP ScrollTrigger.

[English](#english) · [Italiano](#italiano)

---

<a id="english"></a>

## English

Valmori Fiduciaria SA · Valmori Fiduciaire SA · Valmori Treuhand AG · Valmori Fiduciary Ltd.

The site is a single cinematic page. A 161-frame architectural walk leads from the lake facade into the office. Below it, three frosted Studio windows, the mandate, the register, and a private consultation sit on one continuous scroll. The layout is tuned for a wide desktop, a laptop, a tablet, and a phone, with no horizontal overflow.

### Highlights

- **161-frame architectural walk-in.** A native CSS sticky stage holds a `<canvas>` fixed at 1120×630. Frames are pre-decoded with `ImageBitmap` (with an `HTMLImageElement` fallback), then played through a requestAnimationFrame loop with inertia and a sub-frame alpha crossfade. The sequence holds 60fps without resizing the canvas buffer. Reduced motion shows the first frame and skips the scrub.
- **Four languages.** Italian is the default. French, German, and English are native throughout. A switcher of inline SVG flags (Italy, France, Germany, United Kingdom) writes `?lang=` and remembers the choice in `localStorage`.
- **Swiss design system.** Obsidian `#0c0f12`, travertine `#f3efe6` / `#ece5d8`, and champagne bronze `#b8955a`. Manrope in light weights for display and editorial headlines, Inter for interface and body, IBM Plex Mono with tabular figures. Hairlines, short radii, and centered editorial type.
- **Studio windows.** Three full-width architectural windows — Il Consiglio, Il Colonnato, and Lo Studio, localized in Italian, French, German, and English — frame `boardroom.jpg`, `colonnade.jpg`, and `heritage.jpg`. Each sits in a brushed-bronze casing. The photograph starts frosted (`blur(4px)`, softened brightness) and clears on hover, with the editorial title and an invitation: Apri finestra, Ouvrir, Öffnen, or Open window. A click runs a GSAP window reveal: the frame expands from the casement, bronze shutters part, and a lightbox opens over an 18px backdrop blur. From 900px the lightbox is a split: the photograph fills the left column inside a champagne-bronze hairline, and the right column holds the place, a Manrope title, an Inter description, and an IBM Plex Mono counter between thin-stroke SVG arrows. Below 900px the image stacks above the text. Close is a matching hairline control with an SVG ×. Escape and the arrow keys still move through the windows. Three columns from 1024px, two columns with a wide third window from 768px to 1023px, and one full-width column below 768px.
- **Sticky navigation.** A floating pill shows the house mark, the active section, and the current flag. On a fine pointer at desktop width it opens on hover and closes on leave. On tablet and phone a tap opens and closes it. It also closes on Escape, an outside click, or a chosen section, and it stays inside the viewport at 390px.
- **Il registro.** A stacked editorial monograph. On desktop, three chapters — private wealth, corporate governance, and cross-border taxation — layer on scroll. On tablet and phone they stack in the document so the text is readable and does not overlap. Each plate carries architectural photography, a short text, a figure, and the cantonal marks Lugano, Zürich, Geneva, and Zug.
- **Indicazione.** A travertine mandate configurator. Legal form, canton, scope, and modules are typographic strips with a sliding bronze indicator and comfortable tap targets. The obsidian plate `REF · VAL-2026 / CH` lifts in on scroll and rolls the live quote: combined tax rate, capital, timing, and monthly retainer. On tablet and phone the strips and the plate stack.
- **Private consultation.** A drawer for office (Lugano, Zürich, Genève), mandate, name, and email, confirmed in the active language. The panel scrolls on a short screen.
- **Closing.** A centered statement — “Dove il rigore svizzero incontra la visione del Nord Italia.” and its French, German, and English lines — then the footer `© 2026 VALMORI® · by CTRL®`.

### Stack

| | |
| --- | --- |
| Framework | Next.js 15, App Router |
| Language | TypeScript, React 19 |
| Motion | GSAP 3, ScrollTrigger |
| Style | Tailwind CSS v4 |
| Type | Manrope, Inter, IBM Plex Mono |

No environment variables are required.

### Project structure

```
app/
  layout.tsx          Root layout, fonts, frame preload
  page.tsx            Page entry
  globals.css         Design system and section styles
  icon.svg            House mark
components/
  Site.tsx            Page composition
  WalkIn.tsx          Sticky 161-frame canvas
  Nav.tsx             Auto-collapsing navigation
  Gallery.tsx         Studio windows and panoramic lightbox
  Results.tsx         Il registro
  QuickSim.tsx        Indicazione
  ConsultDrawer.tsx   Private consultation
  Statement.tsx       Closing statement
  FlagSwitch.tsx      Language switch
lib/
  i18n.tsx            Language state
  copy/               Italian, French, German, English
  quote.ts            2026 mandate figures
  gsap.ts             GSAP registration
public/
  frames/walkin/      frame-001.webp … frame-161.webp
  images/             Architectural photographs
```

### Local development

Node.js 20 or newer.

```bash
npm install
npm run dev
```

The dev server opens at `http://localhost:3000`. Italian is the default. `?lang=fr`, `?lang=de`, and `?lang=en` select the other languages.

```bash
npm run lint
npm run build
npm run start
```

### Deploy on Vercel

The repository is a standard Next.js app. Vercel detects the framework. Install is `npm install`. Build is `npm run build`. Leave the output directory to Next.js. Add no environment variables.

**From Git**

1. Push this repository to [github.com/kallebesiqueira-dev/valmori](https://github.com/kallebesiqueira-dev/valmori).
2. In Vercel, choose **Add New… → Project** and import that repository.
3. Confirm the root directory is the repository root and the framework preset is Next.js.
4. Deploy.

**One click**

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/kallebesiqueira-dev/valmori&project-name=valmori&framework=nextjs)

The walk-in frames and photographs live in `public/` and ship with the deployment.

### House

Offices in Lugano, Zürich, and Genève. Mandates across Ticino, Geneva, Zurich, Valais, and Zug.

© 2026 VALMORI® · by CTRL®

[Italiano](#italiano)

---

<a id="italiano"></a>

## Italiano

**Fiduciaria privata svizzera e architettura patrimoniale transfrontaliera**

Valmori Fiduciaria SA · Valmori Fiduciaire SA · Valmori Treuhand AG · Valmori Fiduciary Ltd.

Il sito è una sola pagina cinematografica. Una camminata architettonica di 161 fotogrammi conduce dalla facciata sul lago allo studio. Sotto, in un unico scorrimento, tre finestre smerigliate dello Studio, il mandato, il registro e la consulenza privata. L’impaginazione è calibrata per desktop largo, laptop, tablet e telefono, senza scorrimento orizzontale.

### In evidenza

- **Camminata architettonica di 161 fotogrammi.** Uno stage in CSS sticky nativo contiene un `<canvas>` fisso a 1120×630. I fotogrammi sono pre-decodificati con `ImageBitmap` (con riserva su `HTMLImageElement`) e avanzano in un ciclo requestAnimationFrame, con inerzia e una dissolvenza tra un fotogramma e il successivo. La sequenza resta a 60fps senza ridimensionare il buffer del canvas. Con il movimento ridotto resta visibile il primo fotogramma.
- **Quattro lingue.** L’italiano è la lingua di partenza. Francese, tedesco e inglese sono redatti per intero. Un selettore di bandiere SVG (Italia, Francia, Germania, Regno Unito) scrive `?lang=` e conserva la scelta in `localStorage`.
- **Sistema visivo svizzero.** Ossidiana `#0c0f12`, travertino `#f3efe6` / `#ece5d8`, bronzo champagne `#b8955a`. Manrope nei pesi leggeri per i titoli editoriali, Inter per l’interfaccia e il testo, IBM Plex Mono con cifre tabulari. Filetti, raggi brevi, titoli centrati.
- **Finestre dello Studio.** Tre finestre architettoniche a tutta larghezza — Il Consiglio, Il Colonnato e Lo Studio, tradotte in italiano, francese, tedesco e inglese — incorniciano `boardroom.jpg`, `colonnade.jpg` e `heritage.jpg`. Ognuna ha un telaio in bronzo spazzolato. La fotografia parte smerigliata (`blur(4px)`, luminosità attenuata) e si schiarisce al passaggio, con il titolo e l’invito: Apri finestra, Ouvrir, Öffnen oppure Open window. Un clic avvia l’apertura GSAP: il telaio si espande dal serramento, le ante in bronzo si dividono e si apre un lightbox su uno sfondo sfocato di 18px. Da 900px il lightbox è diviso: la fotografia occupa la colonna sinistra, dentro un filetto bronzo champagne, e la colonna destra tiene il luogo, il titolo in Manrope, la descrizione in Inter e un contatore IBM Plex Mono tra frecce SVG a tratto sottile. Sotto i 900px l’immagine sta sopra il testo. Chiudi è un controllo a filetto con una × SVG. Esc e i tasti freccia restano attivi. Tre colonne da 1024px, due colonne con una terza finestra larga da 768px a 1023px, e una colonna a tutta larghezza sotto i 768px.
- **Navigazione sticky.** Una pillola flottante mostra il marchio, la sezione attiva e la bandiera corrente. Con puntatore fine, in desktop, si apre al passaggio e si chiude all’uscita. Su tablet e telefono si apre e si chiude al tocco. Si chiude anche con Esc, con un clic esterno o alla scelta di una sezione, e resta dentro il viewport a 390px.
- **Il registro.** Una monografia editoriale. In desktop tre capitoli — patrimonio privato, governance societaria e fiscalità transfrontaliera — si sovrappongono allo scorrimento. Su tablet e telefono si impilano nel documento, così il testo resta leggibile e non si sovrappone. Ogni tavola unisce fotografia architettonica, un testo breve, una cifra e i segni cantonali di Lugano, Zurigo, Ginevra e Zugo.
- **Indicazione.** Un configuratore del mandato su carta travertino. Forma giuridica, cantone, perimetro e moduli sono fasce tipografiche con un indicatore in bronzo e bersagli comodi al tocco. La lastra d’ossidiana `REF · VAL-2026 / CH` si solleva allo scorrimento e aggiorna l’indicazione: aliquota combinata, capitale, tempi e onorario mensile. Su tablet e telefono le fasce e la lastra si impilano.
- **Consulenza privata.** Un cassetto per la sede (Lugano, Zurigo, Ginevra), il mandato, il nome e l’email, con conferma nella lingua attiva. Il pannello scorre se lo schermo è basso.
- **Chiusura.** Una frase centrata — «Dove il rigore svizzero incontra la visione del Nord Italia.» e le versioni francese, tedesca e inglese — poi il footer `© 2026 VALMORI® · by CTRL®`.

### Stack

| | |
| --- | --- |
| Framework | Next.js 15, App Router |
| Linguaggio | TypeScript, React 19 |
| Movimento | GSAP 3, ScrollTrigger |
| Stile | Tailwind CSS v4 |
| Caratteri | Manrope, Inter, IBM Plex Mono |

Non servono variabili d’ambiente.

### Struttura del progetto

```
app/
  layout.tsx          Layout, caratteri, preload del primo fotogramma
  page.tsx            Ingresso della pagina
  globals.css         Sistema visivo e stili di sezione
  icon.svg            Marchio
components/
  Site.tsx            Composizione della pagina
  WalkIn.tsx          Canvas sticky a 161 fotogrammi
  Nav.tsx             Navigazione a chiusura automatica
  Gallery.tsx         Finestre dello Studio e lightbox panoramico
  Results.tsx         Il registro
  QuickSim.tsx        Indicazione
  ConsultDrawer.tsx   Consulenza privata
  Statement.tsx       Chiusura
  FlagSwitch.tsx      Cambio lingua
lib/
  i18n.tsx            Stato della lingua
  copy/               Italiano, francese, tedesco, inglese
  quote.ts            Cifre di mandato 2026
  gsap.ts             Registrazione di GSAP
public/
  frames/walkin/      frame-001.webp … frame-161.webp
  images/             Fotografie architettoniche
```

### Sviluppo in locale

Node.js 20 o successivo.

```bash
npm install
npm run dev
```

Il server di sviluppo è su `http://localhost:3000`. La lingua di partenza è l’italiano. `?lang=fr`, `?lang=de` e `?lang=en` selezionano le altre.

```bash
npm run lint
npm run build
npm run start
```

### Pubblicazione su Vercel

Il repository è un’app Next.js ordinaria. Vercel riconosce il framework. L’installazione è `npm install`. La build è `npm run build`. La cartella di output resta quella di Next.js. Non vanno aggiunte variabili d’ambiente.

**Da Git**

1. Pubblicare questo repository su [github.com/kallebesiqueira-dev/valmori](https://github.com/kallebesiqueira-dev/valmori).
2. In Vercel, scegliere **Add New… → Project** e importare il repository.
3. Confermare che la root è la root del repository e che il preset è Next.js.
4. Pubblicare.

**Un clic**

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/kallebesiqueira-dev/valmori&project-name=valmori&framework=nextjs)

I fotogrammi della camminata e le fotografie stanno in `public/` e seguono la pubblicazione.

### La casa

Sedi a Lugano, Zurigo e Ginevra. Mandati in Ticino, Ginevra, Zurigo, Vallese e Zugo.

© 2026 VALMORI® · by CTRL®

[English](#english)
