const API = "https://vectorsigma.org/briefer/api/v1";
const CUSTOMER = 1;

const haku = document.getElementById("haku");
const lajittelu = document.getElementById("lajittelu");
const lista = document.getElementById("lista");
const tila = document.getElementById("tila");

let tuotteet = [];
let yritykset = 0;

async function haeTuotteet() {
  tila.textContent = "Ladataan tuotteita...";

  try {
    const vastaus = await fetch(
      `${API}/items?customer=${CUSTOMER}&lang=fi`
    );
    if (vastaus.status === 429) {
    yritykset++;

    if (yritykset > 3) {
    throw new Error("Palvelin on liian kiireinen. Yritä myöhemmin uudelleen.");
  }

  const odotus = Number(vastaus.headers.get("Retry-After")) || 3;
  await new Promise(resolve => setTimeout(resolve, odotus * 1000));
  return haeTuotteet();
}
yritykset = 0;

    if (!vastaus.ok) {
      throw new Error("Tuotteiden lataaminen epäonnistui.");
    }

    const data = await vastaus.json();
    tuotteet = data.items || [];
    nayta();

  } catch (virhe) {
    tila.textContent = "Virhe: " + virhe.message;
  }
}
function nayta() {
  const teksti = haku.value.toLowerCase();

  const tulos = tuotteet
    .filter(t => t.name.toLowerCase().includes(teksti))
    .sort((a, b) =>
      lajittelu.value === "hinta"
        ? (a.price ?? 0) - (b.price ?? 0)
        : a.name.localeCompare(b.name)
    );
  lista.innerHTML = "";

  if (tulos.length === 0) {
    lista.textContent = "Ei hakua vastaavia tuotteita.";
  }
  tulos.forEach(t => {
    const li = document.createElement("li");

    li.textContent =
      t.name + " - " +
      (t.price == null ? "Hinta ei tiedossa" : t.price + " € / " + (t.unit || "")) +
      (t.stock_low ? " - VARASTOSSA VÄHÄN!" : "");
    lista.appendChild(li);
  });
  tila.textContent =
    "Näytetään " + tulos.length + "/" + tuotteet.length + " tuotetta";
}

haku.addEventListener("input", nayta);
lajittelu.addEventListener("change", nayta);
haeTuotteet();
