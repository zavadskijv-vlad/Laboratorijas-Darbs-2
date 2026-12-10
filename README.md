# Mans plānotājs — WADT laboratorijas darbs Nr. 2
10. variants: Uzdevumu saraksta (ToDo) lietotne.

## Palaišana
1. Atarhivējiet projekta ZIP failu.
2. Atveriet projekta mapi terminālī (Windows: PowerShell).
3. Ja ir instalēts Python 3, izpildiet `python -m http.server 8000` (Windows var izmantot `py -m http.server 8000`, macOS/Linux — `python3 -m http.server 8000`).
4. Pārlūkprogrammā atveriet http://localhost:8000. Serveri aptur ar Ctrl+C.
Var arī atvērt index.html tieši, tomēr localStorage darbība failu režīmā ir atkarīga no pārlūkprogrammas. Ieteicams vietējais serveris. npm un internets nav vajadzīgi.

## Funkcijas
Pievienošana, apskate, dzēšana, statusa maiņa, rediģēšana, filtrēšana, dinamiski skaitītāji un progresa josla, CSS animācija, tēmas maiņa, localStorage. Pirmajā palaišanas reizē parādās četri demonstrācijas uzdevumi. Dati paliek vienā pārlūkprogrammā un vietnes adresē; servera datubāzes nav.

## Faili
- `index.html` — sākuma lapa.
- `src/app.js` — React komponents Planner un lietotnes loģika.
- `src/styles.css` — dizains, adaptīvais izkārtojums un animācija.
- `vendor/` — React 16.0.0 un ReactDOM 16.0.1 (MIT), lokālas bibliotēkas mācību demonstrācijai. Versijas nav jaunākās; produkcijas lietotnei tās būtu jāatjaunina.
- `screenshot.png`, `screenshot-dark.png` — pārlūkā renderēta lietotne.

## Pārbaude
JavaScript sintakse pārbaudīta ar Node.js. Chromium testā pārbaudīta uzdevumu pievienošana, tukša ievade, statusa maiņa, progress, filtri, rediģēšana, dzēšana, tēmas maiņa un mobilais platums. Pārbaudes vidē tiešā piekļuve lokālajam URL bija bloķēta, tādēļ lietotnes faili tika ielādēti testa lapā; saglabāšanas loģika pārbaudīta ar localStorage aizstājēju un komponenta atkārtotu montēšanu. Uz sava datora jāpārbauda īsta lapas pārlāde.

## GitHub iesniegšana
1. Izveidojiet jaunu repozitoriju GitHub, piemēram `wadt-todo`.
2. Izvēlieties **Add file → Upload files** (tukšam repozitorijam: **uploading an existing file**).
3. Augšupielādējiet projekta mapes saturu, saglabājot `src` un `vendor` mapju struktūru. Nospiediet **Commit changes**.
4. Nokopējiet repozitorija saiti un ievietojiet to projekta pases GitHub laukā. Ja repozitorijs ir privāts, nodrošiniet pasniedzējam piekļuvi.
5. Palaidiet projektu uz sava datora un pievienojiet savu ekrānuzņēmumu, ja pasniedzējs to pieprasa.

## Aizstāvēšana
React `state` glabā uzdevumus un saskarnes stāvokli. `setState` izraisa atkārtotu renderēšanu. `map` izveido vai pārveido elementus, `filter` atlasa vai dzēš uzdevumus. `localStorage` saglabā JSON datus. Progresa josla ir pabeigto uzdevumu īpatsvars procentos.
