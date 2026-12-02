const tuotteet = [
  { nimi: "Perunat", hinta: 2.53, varasto: 20 },
  { nimi: "Vihannekset", hinta: 3, varasto: 10 },
  { nimi: "Maito", hinta: 1.12, varasto: 13 },
  { nimi: "Naudanliha", hinta: 6.35, varasto: 3 },
  { nimi: "Kananmunat", hinta: 4, varasto: 11 },
  { nimi: "Vadelmahillo", hinta: 6.05, varasto: 33 },
  { nimi: "Marjat", hinta: 6, varasto: 6 }
];

function stock_low(tuote) {
  return tuote.stock <= 3;
}

const haku = document.getElementById("haku");
const lajittelu = document.getElementById("lajittelu");
const lista = document.getElementById("lista");
const tila = document.getElementById("tila");

function nayta() {
  const teksti = haku.value.toLowerCase();
  const tulos = tuotteet
    .filter(t => t.nimi.toLowerCase().includes(teksti) || String(t.hinta).includes(teksti.replace(",", ".")))
    .sort((a, b) =>
      lajittelu.value === "hinta " ? a.hinta - b.hinta : a.nimi.localeCompare(b.nimi)
    );

  lista.innerHTML = "";
  tulos.forEach(t => {
    if (tulos.length === 0) {
    const li = document.createElement("li");
    li.textContent = "Ei hakua vastaavia tuotteita.";
    lista.appendChild(li);
}
    const li = document.createElement("li");
    li.textContent = t.nimi + ", " + t.hinta + "€, " +
  (t.stock === 0 ? "LOPPU" :
   stock_low(t) ? "VARASTO VÄHISSÄ" : "Varastossa");
    lista.appendChild(li);
  });

  tila.textContent = "Näytetään " + tulos.length + "/" + tuotteet.length + " tuotetta";
}

haku.addEventListener("input", nayta);
lajittelu.addEventListener("change", nayta);
nayta();
