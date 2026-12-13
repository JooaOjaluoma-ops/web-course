const lomake = document.getElementById("lomake");
const valmis = document.getElementById("valmis");

const kentat = [
  {
    id: "nimi",
    tarkista: function (arvo) {
      return arvo.trim() === "" ? "Kirjoita nimesi." : "";
    }
  },
  {
    id: "sahkoposti",
    tarkista: function (arvo) {
      if (arvo.trim() === "") {
        return "Kirjoita sähköpostiosoitteesi.";
      }
      const kelpaa = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(arvo.trim());
      return kelpaa ? "" : "Tarkista sähköpostiosoite. Sen pitää olla muotoa nimi@esimerkki.fi.";
    }
  },
  {
    id: "viesti",
    tarkista: function (arvo) {
      return arvo.trim().length < 10
        ? "Kirjoita kysymyksesi. Viestin pitää olla vähintään 10 merkkiä."
        : "";
    }
  }
];

function naytaVirhe(kentta, teksti) {
  document.getElementById(kentta.id + "-virhe").textContent = teksti;
  if (teksti) {
    kentta.setAttribute("aria-invalid", "true");
  } else {
    kentta.removeAttribute("aria-invalid");
  }
}

kentat.forEach(function (k) {
  document.getElementById(k.id).addEventListener("input", function (e) {
    naytaVirhe(e.target, "");
  });
});

lomake.addEventListener("submit", function (e) {
  e.preventDefault();
  valmis.textContent = "";

  let ensimmainenVirhe = null;
  kentat.forEach(function (k) {
    const kentta = document.getElementById(k.id);
    const virhe = k.tarkista(kentta.value);
    naytaVirhe(kentta, virhe);
    if (virhe && !ensimmainenVirhe) {
      ensimmainenVirhe = kentta;
    }
  });

  if (ensimmainenVirhe) {
    ensimmainenVirhe.focus();
    return;
  }

  lomake.reset();
  valmis.textContent = "Viestisi on valmis. Kiitos yhteydenotosta!";
});
