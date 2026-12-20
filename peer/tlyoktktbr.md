# Vertaiskäytettävyystesti: tlyoktktbr

Testattu 20.12, läppäri, Firefox

## 1. Ensivilkaisu
Autokoulu, joka järjestää ajokorttikursseja henkilöauto, moottoripyörä ja traktori -korttia hakeville.

## Löydökset (vakavin ensin)

### 1. Kurssilistassa on samannäköisiä rivejä ja englanninkielisiä nimiä (vakavuus 3, heuristiikka 2)
Kurssit-sivulla "Henkilöauto"-kortin alla on monta riviä, joissa lukee vain "Car (B)" ja hinta (esimerkiksi 2000 €, 2050 €, 2100 €, 2200 €). Rivit eivät erotu toisistaan muulla kuin hinnalla, nimi on englanniksi muun sivun ollessa suomeksi, eikä riveillä näy alkamispäivää. En voinut tietää, mitä kurssia kukin hinta tarkoittaa.
Ehdotus: suomenkielinen nimi ja erottava tieto (alkamispäivä tai kurssin tyyppi) jokaiselle riville.

### 2. Valikko ei korosta nykyistä sivua kaikilla sivuilla (vakavuus 2, heuristiikka 1)
Kurssit- ja Yhteystiedot-sivuilla nykyinen sivu näkyy valikossa keltaisena, mutta kolmannella valikkolinkillä (yritystä esittelevä sivu) mikään linkki ei korostu. Silloin ei näe, missä kohtaa sivustoa on.
Ehdotus: korosta nykyinen sivu samalla tavalla kaikilla sivuilla.

### 3. Kurssilistan viestit ristiriidassa (vakavuus 2, heuristiikka 1)
Sivun tilarivillä lukee "Kurssit ladattu.", mutta heti sen alla on huomautus "Kurssit julkaistaan myöhemmin.", ja silti alla näkyy kursseja hintoineen. Alkamispäivän kohdalla lukee "Päivämäärä ilmoitetaan" ja vapaiden paikkojen kohdalla "Vahvistetaan". Ei selvinnyt, voiko kursseja jo varata.
Ehdotus: yksi selkeä viesti siitä, mikä on jo tiedossa ja mikä ei.

### 4. Etusivun kuvan teksti ja toissijainen linkki on vaikea lukea (vakavuus 2, heuristiikka 8)
Etusivun kuvituksessa teksti "OMA KAISTA.OMA SUUNTA.EI VÄISTETÄ." menee harmaiden palkkien päälle, ja lauseiden välissä ei ole välilyöntejä. Painikkeen vieressä oleva toissijainen linkki on tummanvioletti tummalla taustalla, joten se erottuu heikosti. Korttien kulmissa on pieniä tummansinisiä nuolimerkkejä, jotka ovat lähes näkymättömiä.
Ehdotus: vaalea linkkiväri, välilyönnit tekstiin ja nuolet näkyviin.

### 5. "Hakuvinkit"-painikkeen tarkoitus ei selviä (vakavuus 1, heuristiikka 6)
Kurssilistan hakukenttien alla on leveä valkoinen "Hakuvinkit"-painike, jonka nimestä en arvannut, mitä se tekee. Se myös näyttää erilaiselta kuin kentät.
Ehdotus: kerro nimessä tai lyhyessä ohjeessa, mitä painike avaa.

### 6. Pieniä viimeistelyasioita (vakavuus 1, heuristiikka 4)
Etusivulla rivillä "✓Uusia kursseja alkaa kuukausittain." ei ole välilyöntiä merkin jälkeen. Yhteystiedoissa yhteyshenkilöiden nimet ja puhelinnumero näyttävät esimerkkitiedoilta, mikä heikentää luottamusta.

## Mikä toimi
- Valikon linkit veivät oikeille sivuille ja sivut latautuivat
- Etusivun kortit ohjasivat kurssilistaukseen
- Kurssien haku ja ajokorttiluokan rajaus toimivat
- Sivu kertoi latauksen jälkeen "Kurssit ladattu."
- Yhteydenottolomakkeen kentät olivat selkeästi nimettyjä

## Muuta huomattua
- Sivuston ulkoasu on tumma ja yhtenäinen, ja pääotsikot ovat hyvin luettavia
