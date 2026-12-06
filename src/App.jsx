import React, { useEffect, useRef, useState } from "react";

function PersonalMessage() {
  return (
    <div className="letter">
      <p className="greeting">Kedves Anya és Apa!</p>
      <p>
        Idén egy kis közös időt szeretnénk ajándékozni nektek. Reméljük, jólesik
        majd kiszakadni a hétköznapokból, és együtt tölteni pár szép napot.
      </p>
      <p className="signature">Szeretettel, Dávid, Alíz és Mangó</p>
    </div>
  );
}

const experiences = [
  {
    id: "wellness",
    title: "Wellness",
    description:
      "Meleg víz, lassú reggelek és egy kis csend. Hol esne jól együtt megpihennetek?",
  },
  {
    id: "utazas",
    title: "Utazás",
    description:
      "Barangoljatok egy új helyen, vagy térjetek vissza oda, ahová régóta vágytok.",
  },
];

function Experiences() {
  const [expanded, setExpanded] = useState(null);
  return (
    <section className="experiences" aria-labelledby="experiences-title">
      <h2 id="experiences-title">Mire használhatjátok?</h2>
      {experiences.map(({ id, title, description }) => {
        const open = expanded === id;
        return (
          <div className="experience" key={id}>
            <button
              type="button"
              aria-expanded={open}
              aria-controls={id}
              onClick={() => setExpanded(open ? null : id)}
            >
              {title}
              <span aria-hidden="true" className="plus">
                +
              </span>
            </button>
            <div id={id} className="experience-panel" aria-hidden={!open}>
              <div>
                <p>{description}</p>
              </div>
            </div>
          </div>
        );
      })}
    </section>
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
        <p>A helyszínt és az időpontot ti választjátok.</p>
        <div className="value-band">
          <span>Kettőtök közös ajándéka</span>
          <strong>50 000 Ft</strong>
        </div>
      </header>
      <div className="divider" aria-hidden="true">
        <i />
      </div>
      <PersonalMessage />
      <Experiences />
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
