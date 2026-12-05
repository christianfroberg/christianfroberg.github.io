/* ==========================================================================
   Webbutveckling 1 – kursinnehåll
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
window.KURSER["webbutveckling-1"] = {
  namn: "Webbutveckling 1",
  poang: "100 poäng",
  beskrivning: "Planera, bygga och publicera webbplatser med HTML och CSS – med fokus på struktur, design, tillgänglighet och god kodstandard.",
  moduler: [
    {
      titel: "Introduktion till webben",
      beskrivning: "Hur webben fungerar: klient, server, webbläsare och utvecklingsverktyg.",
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
      titel: "HTML – struktur och semantik",
      beskrivning: "Element, attribut, dokumentstruktur och semantiska taggar.",
      teori: [],
      powerpoints: [],
      videor: [],
      referenser: [],
      ovningsuppgifter: [],
      traningsuppgifter: [],
      examinerande: []
    },
    {
      titel: "CSS – formgivning",
      beskrivning: "Selektorer, färger, typografi, boxmodellen och kaskaden.",
      teori: [],
      powerpoints: [],
      videor: [],
      referenser: [],
      ovningsuppgifter: [],
      traningsuppgifter: [],
      examinerande: []
    },
    {
      titel: "Layout med Flexbox och Grid",
      beskrivning: "Moderna tekniker för att placera innehåll på sidan.",
      teori: [],
      powerpoints: [],
      videor: [],
      referenser: [],
      ovningsuppgifter: [],
      traningsuppgifter: [],
      examinerande: []
    },
    {
      titel: "Responsiv design",
      beskrivning: "Mediafrågor, flexibla bilder och mobilen först.",
      teori: [],
      powerpoints: [],
      videor: [],
      referenser: [],
      ovningsuppgifter: [],
      traningsuppgifter: [],
      examinerande: []
    },
    {
      titel: "Tillgänglighet och användbarhet",
      beskrivning: "WCAG, kontraster, alternativtexter och tangentbordsnavigering.",
      teori: [],
      powerpoints: [],
      videor: [],
      referenser: [],
      ovningsuppgifter: [],
      traningsuppgifter: [],
      examinerande: []
    },
    {
      titel: "Publicering och versionshantering",
      beskrivning: "Git, GitHub och att lägga ut en webbplats på nätet.",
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
      beskrivning: "Planera, bygga, validera och publicera en egen webbplats.",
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
