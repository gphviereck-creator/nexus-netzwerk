
// ========================================
// N.E.X.U.S. – WAHRNEHMUNG
// ========================================


// ========================================
// LÖSUNGEN
// ========================================

const loesungen = {

    beobachtung: "eule",

    audiocode: "27946",

    geruch: "faule eier",

    fehlenderSinn: "geschmackssinn"

};


// ========================================
// HINWEISTEXTE
// ========================================

const hinweise = {

    // HINWEIS 1 – hören

    1: [

        "Außer im ersten und letzten Bild ist in jedem ein Tier zu erkennen.",

        "Gebt das beobachtete Tier im Feld eure Beobachtung ein.",

        "Richtige Lösung: eule"

    ],


    // HINWEIS 2 – tasten

    2: [

        "In der Kiste findet ihr zwei Geheimfächer .",

        "In den Fächern steht jeweils bei welchem Sinn euch der Inhalt weiterhilft."

    ],


    // HINWEIS 3 – hören

    3: [

        "hört euch die Audiodatei an und notiert euch welche Geräusche mehrmahls vorkommen.",

        "Zählt beim nächsten anhören wie oft die Geräusche vorkommen. Die Zahlen ordnet ihr nach der Reihenfolge der Stichpunkte",

        "Zahlencode: 385",

        "Nummeriert als nächstes in dem Beobachtungsprotokoll die Stichpunkte durch, danach könnt ihr den ersten Stichpunkt und die drei Geräusche aus Aufgabe 1 durchstreichen. Übrig bleiben 5 Ziffern",

        "Nun hört euch die Audiodatei noch einmal an und ordnet die Ziffern in der Reihenfolge wie die Geräusche dort vorkommen.",

        "Gebt den ermittelten Code im Feld Bestätigungscode ein.",

        "Bestätigungscode: 27946"

    ],


    // HINWEIS 4 – GERUCHSSINN

    4: [

        "schaut euch die Begriffe auf den Zetteln an.",

        "Welcher Geruch könnte ein Warnsignal sein?",

        "die Gefahr die hier gemeint ist, ist das austrehten von Schwefelwasserstoff.",

        "Gebt den Bergriff im Feld Geruch ein",

        "Geruch: faule eier"

    ],


    // HINWEIS 5 – ABSCHLUSSFRAGE

    5: [

        "Welche Sinne gibt es? Harkt ab welche schon vor kahmen.",

        "Gebt den Begriff im Feld fehlender Sinn ein",

        "Richtige Lösung: geschmackssinn"

    ]

};


// ========================================
// NAVIGATION – DROPDOWN
// ========================================

const dropdown =
    document.querySelector(".nav-dropdown");

const dropdownButton =
    document.querySelector(".nav-dropdown-button");


if (dropdown && dropdownButton) {

    dropdownButton.setAttribute(
        "aria-expanded", "false"
    );

    dropdownButton.addEventListener(
        "click",
        function () {

            dropdown.classList.toggle("offen");

            dropdownButton.setAttribute(
                "aria-expanded",
                dropdown.classList.contains("offen")
            );

        }
    );

    document.addEventListener(
        "click",
        function (event) {

            if (!dropdown.contains(event.target)) {

                dropdown.classList.remove("offen");

                dropdownButton.setAttribute(
                    "aria-expanded", "false"
                );

            }

        }
    );

}


// ========================================
// TEXTEINGABEN VEREINHEITLICHEN
// ========================================

function normalisieren(text) {

    return text
        .trim()
        .toLowerCase()
        .replace(/\s+/g, " ");

}


// ========================================
// ABSCHNITTE EINBLENDEN
// ========================================

function abschnittAnzeigen(id) {

    const abschnitt =
        document.getElementById(id);

    if (!abschnitt) {
        return;
    }

    abschnitt.classList.remove("versteckt");

    abschnitt.scrollIntoView({

        behavior: "smooth",

        block: "start"

    });

}


// ========================================
// RÜCKMELDUNGEN
// ========================================

function rueckmeldungAnzeigen(
    id,
    text,
    richtig
) {

    const meldung =
        document.getElementById(id);

    meldung.textContent = text;

    meldung.classList.remove(
        "richtig",
        "falsch"
    );

    if (richtig) {

        meldung.classList.add("richtig");

    } else {

        meldung.classList.add("falsch");

    }

}


// ========================================
// ANTWORTEN ÜBERPRÜFEN
// ========================================

function antwortPruefen(
    eingabeId,
    buttonId,
    meldungId,
    loesung,
    naechsterAbschnitt,
    abschluss = false
) {

    const eingabe =
        document.getElementById(eingabeId);

    const button =
        document.getElementById(buttonId);

    const antwort =
        normalisieren(eingabe.value);


    // Leeres Eingabefeld

    if (antwort === "") {

        rueckmeldungAnzeigen(

            meldungId,

            "Bitte gebt eine Antwort ein.",

            false

        );

        return;

    }


    // Richtige Antwort

    if (antwort === normalisieren(loesung)) {

        rueckmeldungAnzeigen(

            meldungId,

            "BESTÄTIGUNG ERFOLGREICH",

            true

        );

        eingabe.disabled = true;

        button.disabled = true;


        if (abschluss) {

            pruefungAbschliessen();

        } else {

            abschnittAnzeigen(
                naechsterAbschnitt
            );

        }

    } else {

        // Falsche Antwort

        rueckmeldungAnzeigen(

            meldungId,

            "EINGABE FEHLERHAFT – ERNEUT VERSUCHEN",

            false

        );

        eingabe.focus();

    }

}


// ========================================
// ABSCHNITT 1 – VISUELLE WAHRNEHMUNG
// ========================================

document.getElementById("button-1")
    .addEventListener("click", function () {

        antwortPruefen(

            "antwort-1",

            "button-1",

            "meldung-1",

            loesungen.beobachtung,

            "abschnitt-2"

        );

    });


// ========================================
// ABSCHNITT 2 – UMSCHLAG
// ========================================

document.getElementById("button-weiter")
    .addEventListener("click", function () {

        this.disabled = true;

        abschnittAnzeigen("abschnitt-3");

    });


// ========================================
// ABSCHNITT 3 – AUDITIVE WAHRNEHMUNG
// ========================================

document.getElementById("button-2")
    .addEventListener("click", function () {

        antwortPruefen(

            "antwort-2",

            "button-2",

            "meldung-2",

            loesungen.audiocode,

            "abschnitt-4"

        );

    });


// ========================================
// ABSCHNITT 4 – GERUCH
// ========================================

document.getElementById("button-3")
    .addEventListener("click", function () {

        antwortPruefen(

            "antwort-3",

            "button-3",

            "meldung-3",

            loesungen.geruch,

            "abschnitt-5"

        );

    });


// ========================================
// ABSCHNITT 5 – ABSCHLUSSFRAGE
// ========================================

document.getElementById("button-4")
    .addEventListener("click", function () {

        antwortPruefen(

            "antwort-4",

            "button-4",

            "meldung-4",

            loesungen.fehlenderSinn,

            "pruefung-abgeschlossen",

            true

        );

    });


// ========================================
// PRÜFUNG ABSCHLIESSEN
// ========================================

function pruefungAbschliessen() {

    const bisherigerFortschritt =

        Number(
            localStorage.getItem(
                "nexusFortschritt"
            )
        ) || 1;


    const neuerFortschritt =

        Math.max(
            bisherigerFortschritt,
            3
        );


    localStorage.setItem(

        "nexusFortschritt",

        String(neuerFortschritt)

    );


    abschnittAnzeigen(
        "pruefung-abgeschlossen"
    );

}


// ========================================
// ENTER-TASTE FÜR EINGABEFELDER
// ========================================

for (let nummer = 1; nummer <= 4; nummer++) {

    const eingabe =
        document.getElementById(
            "antwort-" + nummer
        );

    const button =
        document.getElementById(
            "button-" + nummer
        );


    eingabe.addEventListener(
        "keydown",
        function (event) {

            if (event.key === "Enter") {

                event.preventDefault();

                button.click();

            }

        }
    );

}


// ========================================
// HINWEISSYSTEM
// ========================================

const hinweisButtons =
    document.querySelectorAll(
        ".hinweis-button"
    );

const hinweisFenster =
    document.getElementById(
        "hinweis-fenster"
    );

const hinweisTitel =
    document.getElementById(
        "hinweis-titel"
    );

const hinweisText =
    document.getElementById(
        "hinweis-text"
    );

const hinweisSchliessen =
    document.getElementById(
        "hinweis-schliessen"
    );

const hinweisWeiter =
    document.getElementById(
        "hinweis-weiter"
    );

const hinweisZurueck =
    document.getElementById(
        "hinweis-zurueck"
    );


// ========================================
// AKTUELLER HINWEIS
// ========================================

let aktiveHinweisNummer = 1;

let aktuelleHinweisSeite = 0;

let letzterHinweisButton = null;


// ========================================
// HINWEIS AKTUALISIEREN
// ========================================

function hinweisAktualisieren() {

    const hinweisReihe =
        hinweise[aktiveHinweisNummer];


    // Überschrift

    hinweisTitel.textContent =
        "HINWEIS " + aktiveHinweisNummer;


    // Hinweistext

    hinweisText.textContent =
        hinweisReihe[aktuelleHinweisSeite];


    // Zurück-Button ausblenden,
    // wenn der erste Hinweis angezeigt wird.

    hinweisZurueck.hidden =
        aktuelleHinweisSeite === 0;


    // Weiter-Button ausblenden,
    // wenn der letzte Hinweis angezeigt wird.

    hinweisWeiter.hidden =
        aktuelleHinweisSeite >= hinweisReihe.length - 1;


    // Textbereich nach oben scrollen

    hinweisText.scrollTop = 0;

}


// ========================================
// HINWEIS ÖFFNEN
// ========================================

hinweisButtons.forEach(function (button) {

    button.addEventListener(
        "click",
        function () {

            aktiveHinweisNummer =
                Number(this.dataset.hinweis);

            aktuelleHinweisSeite = 0;

            letzterHinweisButton = this;

            hinweisAktualisieren();

            hinweisFenster.hidden = false;

            hinweisSchliessen.focus();

        }
    );

});


// ========================================
// NÄCHSTER HINWEIS
// ========================================

hinweisWeiter.addEventListener(
    "click",
    function () {

        const hinweisReihe =
            hinweise[aktiveHinweisNummer];

        if (aktuelleHinweisSeite < hinweisReihe.length - 1) {

            aktuelleHinweisSeite++;

            hinweisAktualisieren();

            if (hinweisWeiter.hidden) {

                hinweisZurueck.focus();

            }

        }

    }
);


// ========================================
// VORHERIGER HINWEIS
// ========================================

hinweisZurueck.addEventListener(
    "click",
    function () {

        if (aktuelleHinweisSeite > 0) {

            aktuelleHinweisSeite--;

            hinweisAktualisieren();

            if (hinweisZurueck.hidden) {

                hinweisWeiter.focus();

            }

        }

    }
);


// ========================================
// HINWEISFENSTER SCHLIESSEN
// ========================================

function hinweisFensterSchliessen() {

    hinweisFenster.hidden = true;

    if (letzterHinweisButton) {

        letzterHinweisButton.focus();

    }

}


hinweisSchliessen.addEventListener(

    "click",

    hinweisFensterSchliessen

);


// ========================================
// ESCAPE-TASTE
// ========================================

document.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Escape") {

            if (!hinweisFenster.hidden) {

                hinweisFensterSchliessen();

            }

            if (dropdown && dropdownButton) {

                dropdown.classList.remove("offen");

                dropdownButton.setAttribute(
                    "aria-expanded", "false"
                );

            }

        }

    }
);
