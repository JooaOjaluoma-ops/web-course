const API = "https://vectorsigma.org/briefer/api/v1";
const CUSTOMER = 1;

const haku = document.getElementById("haku");
const lajittelu = document.getElementById("lajittelu");
const lista = document.getElementById("lista");
const tila = document.getElementById("tila");

let tuotteet = [];

async function haeSivu(osoite) {
  for (let yritys = 0; yritys < 4; yritys++) {
    const vastaus = await fetch(osoite);

    if (vastaus.status === 429) {
      const odotus = Number(vastaus.headers.get("Retry-After")) || 3;
      tila.textContent = "Palvelin on kiireinen, yritetään hetken päästä uudelleen...";
      await new Promise(resolve => setTimeout(resolve, odotus * 1000));
      continue;
    }

    if (!vastaus.ok) {
      throw new Error("Tuotteiden lataaminen epäonnistui.");
    }
    return vastaus.json();
  }
  throw new Error("Palvelin on liian kiireinen. Yritä myöhemmin uudelleen.");
}

async function haeTuotteet() {
  tila.textContent = "Ladataan tuotteita...";

  try {
    const kaikki = [];
    let kursori = null;
    let sivuja = 0;

    do {
      let osoite = `${API}/items?customer=${CUSTOMER}&lang=fi`;
      if (kursori) {
        osoite += "&cursor=" + encodeURIComponent(kursori);
      }
      const data = await haeSivu(osoite);
      kaikki.push(...(data.items || []));
      kursori = data.next || null;
      sivuja++;
    } while (kursori && sivuja < 50);

    tuotteet = kaikki;
    nayta();
  } catch (virhe) {
    tila.textContent = "Virhe: " + virhe.message;
  }
}

function nimi(t) {
  return t.name || "Nimetön tuote";
}

function nayta() {
  const teksti = haku.value.toLowerCase();

  const tulos = tuotteet
    .filter(t => nimi(t).toLowerCase().includes(teksti))
    .sort((a, b) =>
      lajittelu.value === "hinta"
        ? (a.price ?? 0) - (b.price ?? 0)
        : nimi(a).localeCompare(nimi(b), "fi")
    );

  lista.textContent = "";

  if (tulos.length === 0) {
    const li = document.createElement("li");
    li.textContent = "Ei hakua vastaavia tuotteita.";
    lista.appendChild(li);
  }

  tulos.forEach(t => {
    const li = document.createElement("li");
    const hinta = t.price == null
      ? "Hinta ei tiedossa"
      : t.price + " €" + (t.unit ? " / " + t.unit : "");

    li.textContent = nimi(t) + " - " + hinta + (t.stock_low ? " - VARASTOSSA VÄHÄN!" : "");
    lista.appendChild(li);
  });

  tila.textContent = "Näytetään " + tulos.length + "/" + tuotteet.length + " tuotetta";
}

haku.addEventListener("input", nayta);
lajittelu.addEventListener("change", nayta);
haeTuotteet();
