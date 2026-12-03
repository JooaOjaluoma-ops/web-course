const API = "https://vectorsigma.org/briefer/api/v1";
const CUSTOMER = 1;

async function haeAsiakas() {
  try {
    const vastaus = await fetch(
      `${API}/customer?customer=${CUSTOMER}&lang=fi`
    );

    if (!vastaus.ok) {
      throw new Error("Tietojen hakeminen ei onnistunut.");
    }

    const asiakas = await vastaus.json();
    document.getElementById("yritys").textContent = asiakas.company;

    document.getElementById("yhteystiedot").textContent =
      "Yhteyshenkilö: " + (asiakas.contact || "Ei tiedossa");

    document.getElementById("osoite").textContent =
      asiakas.address || "Osoite on väärä";

    document.getElementById("kartta").href =
      "https://www.openstreetmap.org/search?query=" +
      encodeURIComponent(asiakas.address || asiakas.town);

    asiakas.hours.forEach(a => {
      const li = document.createElement("li");
      li.textContent = a.days + ": " + a.open + "–" + a.close;
      document.getElementById("aukioloajat").appendChild(li);
    });

    asiakas.summer_hours.forEach(a => {
      const li = document.createElement("li");
      li.textContent = a.days + ": " + a.open + "–" + a.close;
      document.getElementById("kesaukioloajat").appendChild(li);
    });

  } catch (virhe) {
    document.getElementById("yhteystiedot").textContent =
      "Asiakastietojen lataaminen ei onnistunut.";
  }
}
haeAsiakas();
