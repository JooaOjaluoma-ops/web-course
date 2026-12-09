const API_URL = "https://vectorsigma.org/briefer/api/v1/news?customer=36&lang=fi";
const STORAGE_KEY = "luetut-uutiset";

const tila = document.getElementById("news-status");
const lista = document.getElementById("news-list");

function haeLuetut() {
  try {
    const arvo = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(arvo) ? arvo : [];
  } catch (virhe) {
    return [];
  }
}

function tallennaLuettu(id) {
  const luetut = heaLuetut();
  if (!luetut.includes(id)) {
    luetut.push(id);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(luetut));
    } catch (virhe) {
    }
  }
}

function muotoilePaiva(paiva) {
  const osat = String(paiva).slice(0, 10).split("-");
  if (osat.length !== 3) {
    return String(paiva);
  }
  return Number (osat[2]) + "." + Number(osat[1]) + "." + osat[0];
}

function merkitseLuetuksi(uutinen, nappi {
  uutinen.dataset.read = "true";
  nappi.textContent = "Luettu";
  nappi.setAttribute("aria-pressed", "true");
}

function luoUutinen(item, luetut) {
  const id = String(item.id);

  const uutinen = document.createElement("article");
  uutinen.dataset.id = id;

  const aika = document.createElement("time");
  aika.dateTime = String(item.date).slice(0, 10);
  aika.textContent = muotoilePaiva(item.date);

  const otsikko = document.createElement("h3");
  otsikko.textContent = item.title;

  const teksti = document.createElement("p");
  teksti.textContent = item.text;

  const nappi = document.createElement("button");
  nappi.type = "button";
  nappi.textContent = "Merkitse luetuksi";
  nappi.setAttribute("aria-pressed", "false");
  nappi.addEventListener("click", function () {
    tallennaLuettu(id);
    merkitseLuetuksi(uutinen, nappi);
  });

  uutinen.append(aika, otsikko, teksti, nappi);

  if (luetut.includes(id)) {
    merkitseLuetuksi(uutinen, nappi);
  }
  return uutinen;
}

async function lataaUutiset() {
  tila.textContent = "Ladataan uutisia...";
  try {
    const vastaus = await fetch(API_URL);
    if (!vastaus.ok) {
      throw new Error("Virhe " + vastaus.status);
    }
    const data = await vastaus.json();
    const uutiset = Array.isArray(data.items) ? data.items.slice(0, 3) : [];

    if (uutiset.length === 0) {
      tila.textContent = "Ei löytynyt uutisia tälle hetkelle.";
      return;
    }

    const luetut = haeLuetut();
    lista.textContent = "";
    uutiset.forEach(function (item) {
      lista.appendChild(luoUutinen(item, luetut));
    });
    tila.textContent = "";
  } catch (virhe) {
    tila.textContent = "Uutisia ei voitu ladata juuri nyt. Muuten sivu toimii normaalisti.";
  }
}

lataaUutiset();
