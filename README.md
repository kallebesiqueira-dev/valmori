# VALMORI®

**Swiss Private Fiduciary & Cross-Border Wealth Architecture**

A private fiduciary house for families and holdings between Northern Italy and Switzerland. Milano · Aosta · Lugano · Genève · Zürich.

Built with the Next.js App Router, TypeScript, and GSAP ScrollTrigger.

[English](#english) · [Italiano](#italiano)

---

<a id="english"></a>

## English

Valmori Fiduciaria SA · Valmori Fiduciaire SA · Valmori Treuhand AG · Valmori Fiduciary Ltd.

The site is a single cinematic page. A 161-frame architectural walk leads from the lake facade into the office. Below it, the studio, the mandate, the register, and a private consultation sit on one continuous scroll.

### Highlights

- **161-frame architectural walk-in.** A native CSS sticky stage holds a `<canvas>` fixed at 1120×630. Frames are pre-decoded with `ImageBitmap` (with an `HTMLImageElement` fallback), then played through a requestAnimationFrame loop with inertia and a sub-frame alpha crossfade. The sequence holds 60fps without resizing the canvas buffer. Reduced motion shows the first frame and skips the scrub.
- **Four languages.** Italian is the default. French, German, and English are native throughout. A switcher of inline SVG flags (Italy, France, Germany, United Kingdom) writes `?lang=` and remembers the choice in `localStorage`.
- **Swiss design system.** Obsidian `#0c0f12`, travertine `#f3efe6` / `#ece5d8`, and champagne bronze `#b8955a`. Cormorant Garamond for titles, Plus Jakarta Sans for text, JetBrains Mono for figures. Hairlines, short radii, and centered editorial type.
- **Sticky navigation.** A floating pill shows the house mark, the active section, and the current flag. It opens on hover or tap and closes on leave, Escape, an outside click, or a chosen section.
- **Il registro.** A stacked editorial monograph. Three chapters — private wealth, corporate governance, and cross-border taxation — layer on scroll. Each plate carries architectural photography, a short text, a figure, and the cantonal marks Lugano, Zürich, Geneva, and Zug.
- **Indicazione.** A travertine mandate configurator. Legal form, canton, scope, and modules are typographic strips with a sliding bronze indicator. The obsidian plate `REF · VAL-2026 / CH` lifts in on scroll and rolls the live quote: combined tax rate, capital, timing, and monthly retainer.
- **Private consultation.** A drawer for office (Lugano, Zürich, Genève), mandate, name, and email, confirmed in the active language.

### Stack

| | |
| --- | --- |
| Framework | Next.js 15, App Router |
| Language | TypeScript, React 19 |
| Motion | GSAP 3, ScrollTrigger |
| Style | Tailwind CSS v4 |
| Type | Cormorant Garamond, Plus Jakarta Sans, JetBrains Mono |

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
  Gallery.tsx         Studio mosaic
  FocusStage.tsx      Image focus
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

Il sito è una sola pagina cinematografica. Una camminata architettonica di 161 fotogrammi conduce dalla facciata sul lago allo studio. Sotto, in un unico scorrimento, lo studio, il mandato, il registro e la consulenza privata.

### In evidenza

- **Camminata architettonica di 161 fotogrammi.** Uno stage in CSS sticky nativo contiene un `<canvas>` fisso a 1120×630. I fotogrammi sono pre-decodificati con `ImageBitmap` (con riserva su `HTMLImageElement`) e avanzano in un ciclo requestAnimationFrame, con inerzia e una dissolvenza tra un fotogramma e il successivo. La sequenza resta a 60fps senza ridimensionare il buffer del canvas. Con il movimento ridotto resta visibile il primo fotogramma.
- **Quattro lingue.** L’italiano è la lingua di partenza. Francese, tedesco e inglese sono redatti per intero. Un selettore di bandiere SVG (Italia, Francia, Germania, Regno Unito) scrive `?lang=` e conserva la scelta in `localStorage`.
- **Sistema visivo svizzero.** Ossidiana `#0c0f12`, travertino `#f3efe6` / `#ece5d8`, bronzo champagne `#b8955a`. Cormorant Garamond per i titoli, Plus Jakarta Sans per il testo, JetBrains Mono per le cifre. Filetti, raggi brevi, titoli centrati.
- **Navigazione sticky.** Una pillola flottante mostra il marchio, la sezione attiva e la bandiera corrente. Si apre al passaggio o al tocco e si chiude all’uscita, con Esc, con un clic esterno o alla scelta di una sezione.
- **Il registro.** Una monografia editoriale a strati. Tre capitoli — patrimonio privato, governance societaria e fiscalità transfrontaliera — si sovrappongono allo scorrimento. Ogni tavola unisce fotografia architettonica, un testo breve, una cifra e i segni cantonali di Lugano, Zurigo, Ginevra e Zugo.
- **Indicazione.** Un configuratore del mandato su carta travertino. Forma giuridica, cantone, perimetro e moduli sono fasce tipografiche con un indicatore in bronzo che scorre. La lastra d’ossidiana `REF · VAL-2026 / CH` si solleva allo scorrimento e aggiorna l’indicazione: aliquota combinata, capitale, tempi e onorario mensile.
- **Consulenza privata.** Un cassetto per la sede (Lugano, Zurigo, Ginevra), il mandato, il nome e l’email, con conferma nella lingua attiva.

### Stack

| | |
| --- | --- |
| Framework | Next.js 15, App Router |
| Linguaggio | TypeScript, React 19 |
| Movimento | GSAP 3, ScrollTrigger |
| Stile | Tailwind CSS v4 |
| Caratteri | Cormorant Garamond, Plus Jakarta Sans, JetBrains Mono |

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
  Gallery.tsx         Mosaico dello studio
  FocusStage.tsx      Fuoco sull’immagine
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
