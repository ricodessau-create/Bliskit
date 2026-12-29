const $ = (s) => document.querySelector(s);
const alle = (s) => [...document.querySelectorAll(s)];
const wurzel = document.documentElement;
wurzel.classList.add("js");

// Menü am Handy
const burger = $(".burger");
burger.addEventListener("click", () => {
  const offen = $("#menue").classList.toggle("offen");
  burger.setAttribute("aria-expanded", offen);
});

// Live-Zustand (Vorschau bleibt beim Seitenwechsel erhalten)
const schalter = $("#live-schalter");
function setzeLive(an) {
  wurzel.classList.toggle("live", an);
  schalter.textContent = an ? "Live-Ansicht beenden" : "Live-Ansicht zeigen";
}
let live = DATEN.live.aktiv;
try { live = (sessionStorage.getItem("live") ?? String(live)) === "true"; } catch {}
setzeLive(live);
schalter.addEventListener("click", () => {
  live = !live;
  setzeLive(live);
  try { sessionStorage.setItem("live", live); } catch {}
});
alle(".js-jetzt").forEach((e) => (e.textContent = DATEN.live.jetzt));
alle(".js-termin").forEach((e) => (e.textContent = DATEN.live.naechstes));

function verweis(text, url) {
  const a = document.createElement("a");
  a.href = url;
  a.textContent = text;
  return a;
}

// Player im Kopfbereich
if ($("#spieler")) {
  const n = DATEN.neuester;
  const audio = n.datei ? new Audio(n.datei) : null;
  $("#spieler-titel").textContent = n.titel;
  $("#spieler-info").textContent = n.info;
  const zeige = (an) => {
    $("#spieler").classList.toggle("laeuft", an);
    $("#play").setAttribute("aria-label", (an ? "Pause: " : "Abspielen: ") + n.titel);
  };
  const ohneTon = () => {
    zeige(false);
    $("#spieler-meldung").replaceChildren(
      "Im Entwurf ist noch kein Song hinterlegt. ",
      verweis(n.titel + " auf Spotify hören", n.link)
    );
  };
  zeige(false);
  if (audio) {
    audio.addEventListener("play", () => zeige(true));
    audio.addEventListener("pause", () => zeige(false));
  }
  $("#play").addEventListener("click", () => {
    if (!audio) return ohneTon();
    if (audio.paused) audio.play().catch(ohneTon);
    else audio.pause();
  });
}

// Runen werfen
if ($("#werfen")) {
  const zeichen = [..."ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟ"];
  const eigene = [...DATEN.gespielt, ...DATEN.playlist]
    .filter(([, k]) => ["Bliskit", "SadHarlequin", "Klangrboda"].includes(k));
  $("#werfen").addEventListener("click", () => {
    const box = $("#runen");
    box.classList.remove("wirft");
    void box.offsetWidth;
    box.classList.add("wirft");
    alle("#runen span").forEach((s) => (s.textContent = zeichen[Math.floor(Math.random() * zeichen.length)]));
    const [titel, kuenstler] = eigene[Math.floor(Math.random() * eigene.length)];
    $("#wurf").replaceChildren(
      `„${titel}“ von ${kuenstler}. `,
      verweis("In der Mediathek suchen", "https://bliskit-sadharlequin.de/mediathek/")
    );
  });
}

// Albumfilter
if ($("#suche")) {
  const filtern = () => {
    const text = $("#suche").value.trim().toLowerCase();
    const k = $("[name=k]:checked").value;
    let treffer = 0;
    alle(".alben li").forEach((li) => {
      const passt = li.dataset.suche.includes(text) && (!k || li.dataset.kuenstler === k);
      li.hidden = !passt;
      if (passt) treffer++;
    });
    $("#leer").textContent = treffer ? "" : "Kein Album gefunden. Prüf die Schreibweise oder wähle „Alle“.";
  };
  $("#suche").addEventListener("input", filtern);
  alle("[name=k]").forEach((r) => r.addEventListener("change", filtern));
}

// Wunschbox: im Entwurf wird nichts übertragen
if ($("#wunsch")) {
  const f = $("#wunsch");
  f.quelle.addEventListener("change", () => {
    const datei = f.quelle.value === "datei";
    $("#feld-datei").hidden = !datei;
    $("#feld-link").hidden = datei;
    f.link.required = !datei;
    f.link.disabled = datei;
    f.datei.required = datei;
  });
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!f.reportValidity()) return;
    $("#wunsch-meldung").textContent = "Alles ausgefüllt. Das ist ein Entwurf, dein Wunsch wurde nicht gesendet.";
  });
  const fuelle = (ziel, songs) => songs.forEach(([titel, kuenstler]) => {
    const li = document.createElement("li");
    const s = document.createElement("span");
    s.textContent = kuenstler;
    li.append(titel, s);
    $(ziel).append(li);
  });
  fuelle("#playlist", DATEN.playlist);
  fuelle("#gespielt", DATEN.gespielt);
}

// Runen-Umwandler, älteres Futhark. Doppel-S und ß werden bewusst nur als eine Rune geschrieben.
if ($("#runen-ein")) {
  const f = { th: "ᚦ", ng: "ᛜ", a: "ᚨ", b: "ᛒ", c: "ᚲ", d: "ᛞ", e: "ᛖ", f: "ᚠ", g: "ᚷ", h: "ᚺ", i: "ᛁ", j: "ᛃ", k: "ᚲ", l: "ᛚ", m: "ᛗ", n: "ᚾ", o: "ᛟ", p: "ᛈ", q: "ᚲ", r: "ᚱ", s: "ᛊ", t: "ᛏ", u: "ᚢ", v: "ᚹ", w: "ᚹ", x: "ᚲᛊ", y: "ᛃ", z: "ᛉ", ä: "ᚨᛖ", ö: "ᛟᛖ", ü: "ᚢᛖ", ß: "ᛊ", å: "ᚨ", " ": " " };
  const wandle = () => {
    $("#runen-aus").textContent = $("#runen-ein").value.toLowerCase().replace(/ss/g, "s").replace(/th|ng|./gu, (z) => f[z] ?? z);
  };
  $("#runen-ein").addEventListener("input", wandle);
  wandle();
  $("#runen-kopie").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText($("#runen-aus").textContent);
      $("#kopie").textContent = "Runen kopiert.";
    } catch {
      $("#kopie").textContent = "Kopieren ging nicht. Markiere die Runen und kopiere sie von Hand.";
    }
  });
}
