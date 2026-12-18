"use client";

import { useState } from "react";
import { ConsultDrawer } from "@/components/ConsultDrawer";
import { Gallery } from "@/components/Gallery";
import { Nav } from "@/components/Nav";
import { QuickSim } from "@/components/QuickSim";
import { Results } from "@/components/Results";
import { Statement } from "@/components/Statement";
import { WalkIn } from "@/components/WalkIn";
import { useI18n } from "@/lib/i18n";
import { initialSelection, type Selection } from "@/lib/quote";

export function Site() {
  const { copy } = useI18n();
  const [selection, setSelection] = useState<Selection>(initialSelection);
  const [consult, setConsult] = useState(false);

  return (
    <>
      <Nav />
      <main>
        <WalkIn />
        <div className="page">
          <section id="studio" className="studio-block" data-screen="studio">
            <p className="places">{copy.line}</p>
            <Gallery />
          </section>
          <QuickSim selection={selection} onChange={setSelection} onConsult={() => setConsult(true)} />
          <Results />
          <Statement onOpen={() => setConsult(true)} />
        </div>
      </main>
      {consult ? <ConsultDrawer selection={selection} onClose={() => setConsult(false)} /> : null}
    </>
  );
}
