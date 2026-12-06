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
      titel: "Server och PHP",
      beskrivning: "",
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
      titel: "State och datalagring",
      beskrivning: "",
      teori: [],
      powerpoints: [],
      videor: [],
      referenser: [],
      ovningsuppgifter: [],
      traningsuppgifter: [],
      examinerande: []
    },
    {
      titel: "Permanent datalagring",
      beskrivning: "",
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
      beskrivning: "",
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
