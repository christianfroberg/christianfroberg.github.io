/* ==========================================================================
   Webbserverprogrammering 1 – kursinnehåll
   --------------------------------------------------------------------------
   Så här lägger du till en länk:
     Leta upp rätt modul och delrubrik och lägg till ett objekt i listan:

       teori: [
         { titel: "Introduktion", url: "https://docs.google.com/..." },
         { titel: "Fördjupning", url: "https://...", beskrivning: "Valfri kort text" }
       ],

   Delrubriker:  teori, powerpoints, videor, referenser, ovningsuppgifter,
                 traningsuppgifter, examinerande
   Ny modul:     kopiera ett helt modul-block { ... } och ändra titeln.
   Ordningen i filen = ordningen på sidan. Numreringen sker automatiskt.
   Tänk på kommatecken mellan objekten och citattecken runt texter.
   ========================================================================== */
window.KURSER = window.KURSER || {};
window.KURSER["webbserverprogrammering-1"] = {
  namn: "Webbserverprogrammering 1",
  poang: "100 poäng",
  beskrivning: "Skapa dynamiska webbapplikationer som körs på servern – med formulär, databaser, inloggning och säkerhet.",
  moduler: [
    {
      titel: "Introduktion – klient, server och HTTP",
      beskrivning: "Hur en förfrågan går från webbläsaren till servern och tillbaka.",
      teori: [
        { titel: "Exempellänk – byt ut mot ditt eget material", url: "https://developer.mozilla.org/" }
      ],
      powerpoints: [],
      videor: [],
      referenser: [],
      ovningsuppgifter: [],
      traningsuppgifter: [],
      examinerande: []
    },
    {
      titel: "Grunder i serverprogrammering",
      beskrivning: "Utvecklingsmiljö, variabler, villkor, loopar och funktioner på servern.",
      teori: [],
      powerpoints: [],
      videor: [],
      referenser: [],
      ovningsuppgifter: [],
      traningsuppgifter: [],
      examinerande: []
    },
    {
      titel: "Formulär och datahantering",
      beskrivning: "GET och POST, validering och att ta emot data från användaren.",
      teori: [],
      powerpoints: [],
      videor: [],
      referenser: [],
      ovningsuppgifter: [],
      traningsuppgifter: [],
      examinerande: []
    },
    {
      titel: "Databaser och SQL",
      beskrivning: "Tabeller, relationer och att hämta och spara data från en webbapplikation.",
      teori: [],
      powerpoints: [],
      videor: [],
      referenser: [],
      ovningsuppgifter: [],
      traningsuppgifter: [],
      examinerande: []
    },
    {
      titel: "Sessioner, cookies och inloggning",
      beskrivning: "Att hålla reda på användare och bygga ett inloggningssystem.",
      teori: [],
      powerpoints: [],
      videor: [],
      referenser: [],
      ovningsuppgifter: [],
      traningsuppgifter: [],
      examinerande: []
    },
    {
      titel: "Säkerhet i webbapplikationer",
      beskrivning: "SQL-injektion, XSS, lösenordshashning och säker hantering av data.",
      teori: [],
      powerpoints: [],
      videor: [],
      referenser: [],
      ovningsuppgifter: [],
      traningsuppgifter: [],
      examinerande: []
    },
    {
      titel: "Slutprojekt",
      beskrivning: "Planera och bygga en egen dynamisk webbapplikation.",
      teori: [],
      powerpoints: [],
      videor: [],
      referenser: [],
      ovningsuppgifter: [],
      traningsuppgifter: [],
      examinerande: []
    }
  ]
};
