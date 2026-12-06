import React, { useEffect, useRef, useState } from "react";

function PersonalMessage() {
  return (
    <div className="letter">
      <p className="greeting">Kedves Anya és Apa!</p>
      <p>
        Idén egy kis közös időt szeretnénk ajándékozni nektek. Reméljük, jólesik
        majd kiszakadni a hétköznapokból, és együtt tölteni pár szép napot.
      </p>
      <p className="signature">Szeretettel, Dávid és Alíz</p>
    </div>
  );
}

function GiftCard() {
  const heading = useRef(null);
  useEffect(() => {
    heading.current.focus({ preventScroll: true });
  }, []);
  return (
    <article className="card">
      <header>
        <p className="holiday">Boldog karácsonyt!</p>
        <h1 ref={heading} tabIndex={-1}>
          Egy utazás vagy néhány nap pihenés
        </h1>
        <p>
          Ez a karácsonyi ajándékutalvány egy utazásra vagy néhány nap pihenésre
          szól. A helyszínt és az időpontot ti választjátok.
        </p>
      </header>
      <div className="divider" aria-hidden="true">
        <i />
      </div>
      <PersonalMessage />
    </article>
  );
}

export function App() {
  const [phase, setPhase] = useState("closed");

  function unwrap() {
    if (phase !== "closed") return;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    setPhase(reducedMotion ? "open" : "opening");
  }

  return (
    <main>
      {phase === "open" ? (
        <GiftCard />
      ) : (
        <section
          className="wrapping"
          data-phase={phase}
          onAnimationEnd={(event) => {
            if (event.target === event.currentTarget && phase === "opening")
              setPhase("open");
          }}
        >
          <p className="holiday">Boldog karácsonyt!</p>
          <h1>Anyának és Apának</h1>
          <button
            type="button"
            className="unwrap"
            onClick={unwrap}
            aria-disabled={phase === "opening"}
          >
            <span className="parcel" aria-hidden="true">
              <span className="lid">
                <i />
              </span>
            </span>
            <span className="unwrap-label">Ajándék kibontása</span>
          </button>
        </section>
      )}
    </main>
  );
}
