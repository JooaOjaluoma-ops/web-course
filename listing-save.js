const AVAIN = "tuotehaku";
const haku = document.getElementById("haku");
const lajittelu = document.getElementById("lajittelu");

function lueTallennettu() {
  try {
    return JSON.parse(localStorage.getItem(AVAIN)) || {};
  } catch (virhe) {
    return {};
  }
}

function tallenna() {
  try {
    localStorage.setItem(AVAIN, JSON.stringify({
      haku: haku.value,
      lajittelu: lajittelu.value
    }));
  } catch (virhe) {}
}

const tallennettu = lueTallennettu();

if (typeof tallennettu.haku === "string") {
  haku.value = tallennettu.haku;
}

const sallitut = Array.from(lajittelu.options).map(function (o) {
  return o.value;
});
if (sallitut.includes(tallennettu.lajittelu)) {
  lajittelu.value = tallennettu.lajittelu;
}

haku.addEventListener("input", tallenna);
lajittelu.addEventListener("change", tallenna);
