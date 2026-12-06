import React from "react";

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
  return (
    <article className="card">
      <header>
        <p className="holiday">Boldog karácsonyt!</p>
        <h1>Egy utazás vagy néhány nap pihenés</h1>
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
  return (
    <main>
      <GiftCard />
    </main>
  );
}
