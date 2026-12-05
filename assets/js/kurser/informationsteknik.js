/* ==========================================================================
   Informationsteknik – kursinnehåll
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
window.KURSER["informationsteknik"] = {
  namn: "Informationsteknik",
  beskrivning: "Grundläggande kunskaper om datorer, nätverk och informationssäkerhet – och om hur digital teknik påverkar individ och samhälle.",
  moduler: [
    {
      titel: "Introduktion till informationsteknik",
      beskrivning: "Vad är IT? Begrepp, historik och kursens upplägg.",
      teori: [
        { titel: "Exempellänk – byt ut mot ditt eget material", url: "https://www.skolverket.se/" }
      ],
      powerpoints: [],
      videor: [],
      referenser: [],
      ovningsuppgifter: [],
      traningsuppgifter: [],
      examinerande: []
    },
    {
      titel: "Datorns uppbyggnad",
      beskrivning: "Processor, minne, lagring och hur komponenterna samverkar.",
      teori: [],
      powerpoints: [],
      videor: [],
      referenser: [],
      ovningsuppgifter: [],
      traningsuppgifter: [],
      examinerande: []
    },
    {
      titel: "Operativsystem och programvara",
      beskrivning: "Operativsystemets uppgifter, filsystem och olika typer av program.",
      teori: [],
      powerpoints: [],
      videor: [],
      referenser: [],
      ovningsuppgifter: [],
      traningsuppgifter: [],
      examinerande: []
    },
    {
      titel: "Datarepresentation",
      beskrivning: "Binära och hexadecimala tal, text, bild och ljud i digital form.",
      teori: [],
      powerpoints: [],
      videor: [],
      referenser: [],
      ovningsuppgifter: [],
      traningsuppgifter: [],
      examinerande: []
    },
    {
      titel: "Nätverk och internet",
      beskrivning: "IP-adresser, protokoll, DNS och hur data tar sig fram på internet.",
      teori: [],
      powerpoints: [],
      videor: [],
      referenser: [],
      ovningsuppgifter: [],
      traningsuppgifter: [],
      examinerande: []
    },
    {
      titel: "Informationssäkerhet",
      beskrivning: "Hot, risker, lösenord, kryptering och säkert beteende.",
      teori: [],
      powerpoints: [],
      videor: [],
      referenser: [],
      ovningsuppgifter: [],
      traningsuppgifter: [],
      examinerande: []
    },
    {
      titel: "Digitalisering, etik och samhälle",
      beskrivning: "Hur IT påverkar arbetsliv, integritet, miljö och demokrati.",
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
