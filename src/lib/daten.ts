// Zentrale Angaben – Quelle: Vertragsvorlage Website + Wartungs-Abo und GISA-Eintrag (Stand 04.12.2026).
// Nichts hier erfinden. Unbestätigtes steht in OFFEN.md im Repo-Root.

export const firma = {
  name: "Webservice Marchfeld",
  zusatz: "Websites & Wartung",
  inhaber: "Dominik Kautz",
  strasse: "Kellergasse 160",
  plz: "2262",
  ort: "Grub an der March",
  land: "Österreich",
  telefon: "0660 7686655",
  telefonLink: "+436607686655",
  whatsapp: "https://wa.me/436607686655",
  email: "kontakt@webservice-marchfeld.at",
  emailDatenschutz: "datenschutz@webservice-marchfeld.at",
  gisa: "40445014",
  gewerbe: "Dienstleistungen in der automatischen Datenverarbeitung und Informationstechnik",
  behoerde: "Bezirkshauptmannschaft Gänserndorf",
  gewerbeSeit: "4. Dezember 2026",
  domain: "webservice-marchfeld.at",
};

export const nav = [
  { id: "leistungen", text: "Was ich mache" },
  { id: "ablauf", text: "So läuft's" },
  { id: "preise", text: "Pakete" },
  { id: "ueber-mich", text: "Über mich" },
  { id: "kontakt", text: "Kontakt" },
];

export const pakete = [
  {
    name: "Mini",
    preis: "190",
    umfang: "Onepager",
    text: "Eine Seite mit allen wichtigen Abschnitten. Perfekt, um endlich gut gefunden zu werden.",
    punkte: ["Eine Seite, alle Infos auf einen Blick", "Optimiert für Handy, Tablet und Desktop", "Impressum & Datenschutz als Entwurf", "Technische Prüfung vor dem Livegang", "2 Korrekturschleifen"],
  },
  {
    name: "Start",
    preis: "290",
    umfang: "bis 3 Unterseiten",
    text: "Mehr Platz für Angebot, Team oder Speisekarte – sauber auf eigene Seiten verteilt.",
    punkte: ["Bis zu 3 Unterseiten", "Optimiert für Handy, Tablet und Desktop", "Impressum & Datenschutz als Entwurf", "Technische Prüfung vor dem Livegang", "2 Korrekturschleifen"],
  },
  {
    name: "Betrieb",
    preis: "490",
    umfang: "bis 5 Unterseiten",
    text: "Der volle Auftritt – mit Extras wie Galerie, Karte oder Kontaktformular.",
    punkte: ["Bis zu 5 Unterseiten", "Wahlweise Galerie, Karte oder Kontaktformular", "Impressum & Datenschutz als Entwurf", "Technische Prüfung vor dem Livegang", "2 Korrekturschleifen"],
  },
];

export const abo = {
  zeilen: [
    { leistung: "Hosting inkl. SSL-Zertifikat", basis: true, pflege: true },
    { leistung: "Technische Aktualisierung und Sicherheitsupdates", basis: true, pflege: true },
    { leistung: "Datensicherung über den Versionsverlauf", basis: true, pflege: true },
    { leistung: "Erreichbarkeits- und SSL-Überwachung", basis: true, pflege: true },
    { leistung: "Domain inbegriffen (vermittelt und verwaltet, Inhaber sind Sie)", basis: "–", pflege: true },
    { leistung: "Inhaltliche Änderungen (Öffnungszeiten, Texte, Fotos, Preise)", basis: "45 €/Std.", pflege: "1 Runde/Monat, bis ca. 1 Std." },
  ],
};
