# Kursmaterial

Webbplats med kursmaterial för **Informationsteknik**, **Webbutveckling 1** och **Webbserverprogrammering 1**.
Publiceras med GitHub Pages.

## Struktur

```
index.html                         Startsida med alla kurser
informationsteknik.html            Kurssida
webbutveckling-1.html              Kurssida
webbserverprogrammering-1.html     Kurssida
assets/css/style.css               Gemensam design
assets/js/kurs.js                  Bygger kurssidorna (behöver normalt inte ändras)
assets/js/kurser/*.js              ← INNEHÅLLET: en datafil per kurs
```

## Lägga till länkar

Öppna kursens datafil i `assets/js/kurser/` (det går bra att redigera direkt på github.com),
leta upp modulen och lägg till en rad under rätt delrubrik:

```js
teori: [
  { titel: "Introduktion till HTML", url: "https://docs.google.com/document/d/..." },
  { titel: "Fördjupning", url: "https://...", beskrivning: "Valfri kort förklaring" }
],
```

Delrubrikerna är `teori`, `powerpoints`, `videor`, `referenser`, `ovningsuppgifter`, `traningsuppgifter` och `examinerande`.
En tom lista `[]` visas som "Inget material upplagt ännu".

- **Ny modul:** kopiera ett helt `{ ... }`-block i `moduler`, och ändra titel och beskrivning. Numreringen sker automatiskt.
- **Ta bort exempellänken:** varje kurs har en "Exempellänk" i modul 1 som bara visar hur det ser ut.
- **Ny delrubrik:** lägg till den i listan `KATEGORIER` överst i `assets/js/kurs.js`.

Tänk på kommatecken mellan objekten och citattecken runt texterna. Bryts sidan efter en ändring
beror det nästan alltid på ett saknat eller extra kommatecken.

## Lägga till en ny kurs

1. Kopiera en datafil i `assets/js/kurser/` och ändra id:t i `window.KURSER["..."]`.
2. Kopiera en kurssida (t.ex. `webbutveckling-1.html`), ändra `data-kurs`, rubriken och sökvägen till datafilen.
   Färgtema väljs med klassen på `<body>`: `tema-it` (grön), `tema-webb` (blå) eller `tema-server` (röd).
3. Lägg till kursen i menyn (`<nav class="topnav">`) på alla sidor och som kort på `index.html`.

## Om ändringar inte syns

Webbläsare och GitHub sparar filerna en stund (upp till ca 10 minuter). Alla CSS- och JS-filer
länkas därför med ett versionsnummer, t.ex. `assets/js/kurs.js?v=2`.

Ändrar du något som måste synas direkt, eller ändrar du i `kurs.js` eller `style.css`, räknar du upp
numret (`?v=2` → `?v=3`) i alla HTML-filer. Då hämtar alla besökare de nya filerna med en gång.
