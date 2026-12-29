// Alle Inhalte, die sich oft ändern, stehen hier an einer Stelle.
const DATEN = {
  // Neuester Song im Kopfbereich. "datei" = Pfad zur MP3, z. B. "audio/nordwinde.mp3"
  neuester: {
    titel: "Nordwinde",
    info: "Das neue Album von Bliskit",
    datei: "",
    link: "https://open.spotify.com/intl-de/album/4KQJpgQMJ5Cq6Ck17xRF02"
  },
  live: {
    // true, während das Live läuft. Der Knopf im Entwurfsbalken schaltet nur die Vorschau um.
    aktiv: false,
    naechstes: "Freitag, 1. Januar 2027, 19 Uhr",
    jetzt: "Wolfsbrunnen von Ahnenseele"
  },
  playlist: [
    ["Die Zeit der Menschen", "Crazyhunter130"],
    ["Nein", "Trebron"],
    ["Vikings Allfather", "Robert Raile"],
    ["Lieber Gott", "Kaltfront"],
    ["Wo meine Wurzeln liegen", "Klangrboda"],
    ["Wenn die Kirschblüten fallen", "SadHarlequin"],
    ["Der Schmerz in deinen Augen", "Bliskit"],
    ["Die längste Nacht", "Skaldenzorn"]
  ],
  gespielt: [
    ["Hel, warte noch", "Bliskit"],
    ["Die Melodie meines Herzens", "Bliskit"],
    ["Das Herz eines Nordmanns", "Bliskit"],
    ["Herz der neun Welten", "Bliskit"],
    ["Flieg, mein Kind", "Klangrboda"],
    ["Walzer unter Polarlichtern", "Klangrboda"],
    ["Sei ein Licht", "SadHarlequin"],
    ["Oma", "SadHarlequin"],
    ["Trotz deiner Schatten", "SadHarlequin"]
  ]
};
