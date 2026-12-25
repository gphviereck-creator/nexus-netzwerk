
// ========================================
// N.E.X.U.S. – ANALYSEPRÜFUNG
// ========================================


// ========================================
// LÖSUNGEN
// ========================================

const richtigesLoesungswort = "spuren";


const gefahrenLoesungen = {

    "gefahr-forschung": "gering",

    "gefahr-server": "mittel",

    "gefahr-waren": "keine",

    "gefahr-technik": "hoch",

    "gefahr-lager": "keine",

    "gefahr-lueftung": "keine"

};


const kennziffern = {

    "gefahr-forschung": "4",

    "gefahr-server": "7",

    "gefahr-waren": "2",

    "gefahr-technik": "9",

    "gefahr-lager": "5",

    "gefahr-lueftung": "1"

};


// Speicherschlüssel für Prüfungsfortschritt

const speicherSchluessel = "analyseFortschritt";

const abschlussSchluessel = "analyseBestanden";


// ========================================
// HILFSFUNKTIONEN
// ========================================

function anzeigen(id, scrollen = true) {

    const element = document.getElementById(id);

    element.hidden = false;

    if (scrollen) {

        element.scrollIntoView({

            behavior: "smooth",

            block: "nearest"

        });

    }

}


function ausblenden(id) {

    document.getElementById(id).hidden = true;

}


function normalisieren(text) {

    return text
        .trim()
        .toLowerCase()
        .replace(/\s+/g, " ");

}


function fehlerAnzeigen(id, sichtbar) {

    document.getElementById(id).hidden = !sichtbar;

}


// ========================================
// FORTSCHRITT SPEICHERN
// ========================================

function fortschrittSpeichern(stufe) {

    const bisher = Number(

        localStorage.getItem(speicherSchluessel) || 0

    );

    localStorage.setItem(

        speicherSchluessel,

        Math.max(bisher, stufe)

    );

}


// ========================================
// NAVIGATION – DROPDOWN
// ========================================

const dropdown =

    document.querySelector(".nav-dropdown");


const dropdownButton =

    document.querySelector(".nav-dropdown-button");


dropdownButton.addEventListener("click", function () {

    dropdown.classList.toggle("offen");

});


document.addEventListener("click", function (event) {

    if (!dropdown.contains(event.target)) {

        dropdown.classList.remove("offen");

    }

});


// ========================================
// AUFGABE 1 – BILDERRÄTSEL
// ========================================

const loesungswortFeld =

    document.getElementById("loesungswort");


const wortPruefenButton =

    document.getElementById("wort-pruefen");


function wortPruefen() {

    const eingabe = normalisieren(

        loesungswortFeld.value

    );


    if (eingabe === richtigesLoesungswort) {

        fehlerAnzeigen("wort-fehler", false);

        loesungswortFeld.disabled = true;

        wortPruefenButton.disabled = true;

        wortPruefenButton.textContent = "BESTÄTIGT";

        fortschrittSpeichern(1);

        anzeigen("umschlag-freigabe");

    } else {

        fehlerAnzeigen("wort-fehler", true);

    }

}


wortPruefenButton.addEventListener(

    "click",

    wortPruefen

);


loesungswortFeld.addEventListener(

    "keydown",

    function (event) {

        if (event.key === "Enter") {

            wortPruefen();

        }

    }

);


// ========================================
// UMSCHLAG – WEITER ZU DEN BEWEISEN
// ========================================

document.getElementById("weiter-beweise")

    .addEventListener("click", function () {

        fortschrittSpeichern(2);

        anzeigen("aufgabe-2");

    });


// ========================================
// AUFGABE 2 – BEWEISMATERIAL
// ========================================

document.getElementById("weiter-gefahren")

    .addEventListener("click", function () {

        fortschrittSpeichern(3);

        anzeigen("aufgabe-3");

    });


// ========================================
// AUDIO – NUR EINE AUFNAHME GLEICHZEITIG
// ========================================

const audioElemente =

    document.querySelectorAll(".messwert audio");


audioElemente.forEach(function (audio) {

    audio.addEventListener("play", function () {

        audioElemente.forEach(function (anderesAudio) {

            if (anderesAudio !== audio) {

                anderesAudio.pause();

            }

        });

    });

});


// ========================================
// AUFGABE 3 – GEFAHRENEINSCHÄTZUNG
// ========================================

const gefahrenFelder =

    document.querySelectorAll(".gefahren-bereich select");


// Auswahl farblich darstellen

gefahrenFelder.forEach(function (feld) {

    feld.addEventListener("change", function () {

        feld.closest(".gefahren-bereich")

            .dataset.stufe = feld.value;

        fehlerAnzeigen("gefahren-fehler", false);

    });

});


// Fehlermeldung

function gefahrenFehler(text) {

    document.getElementById("gefahren-fehler")

        .textContent = text;

    fehlerAnzeigen("gefahren-fehler", true);

}


// Gefahreneinschätzung überprüfen

function gefahrenPruefen() {

    const eingaben = {};


    gefahrenFelder.forEach(function (feld) {

        eingaben[feld.id] = feld.value;

    });


    const werte = Object.values(eingaben);


    // Wurden alle Bereiche bewertet?

    if (werte.includes("")) {

        gefahrenFehler(

            "Die Gefahreneinschätzung ist unvollständig. " +

            "Bewertet sämtliche sechs Bereiche."

        );

        return;

    }


    // Wurden die Gefahrenstufen richtig verteilt?

    const anzahlKeine = werte.filter(

        wert => wert === "keine"

    ).length;


    const anzahlGering = werte.filter(

        wert => wert === "gering"

    ).length;


    const anzahlMittel = werte.filter(

        wert => wert === "mittel"

    ).length;


    const anzahlHoch = werte.filter(

        wert => wert === "hoch"

    ).length;


    if (

        anzahlKeine !== 3 ||

        anzahlGering !== 1 ||

        anzahlMittel !== 1 ||

        anzahlHoch !== 1

    ) {

        gefahrenFehler(

            "Die Verteilung der Gefahrenstufen ist nicht korrekt. " +

            "Drei Bereiche sind ungefährdet. " +

            "Die übrigen Bereiche besitzen jeweils " +

            "eine unterschiedliche Gefahrenstufe."

        );

        return;

    }


    // Stimmen alle Zuordnungen?

    const allesRichtig =

        Object.keys(gefahrenLoesungen).every(

            id => eingaben[id] === gefahrenLoesungen[id]

        );


    if (!allesRichtig) {

        gefahrenFehler(

            "Gefahreneinschätzung abgelehnt. " +

            "Mindestens eine Bewertung ist nicht korrekt. " +

            "Überprüft sämtliche Beweismittel erneut."

        );

        return;

    }


    // Prüfung bestanden

    fehlerAnzeigen("gefahren-fehler", false);

    pruefungAbschliessen();

}


document.getElementById("gefahren-pruefen")

    .addEventListener("click", gefahrenPruefen);


// ========================================
// SCHLOSSCODE ERMITTELN
// ========================================

function schlosscodeErmitteln() {

    const reihenfolge = [

        "hoch",

        "mittel",

        "gering"

    ];


    return reihenfolge.map(function (stufe) {

        const bereich =

            Object.keys(gefahrenLoesungen).find(

                id => gefahrenLoesungen[id] === stufe

            );

        return kennziffern[bereich];

    }).join("");

}


// ========================================
// PRÜFUNGSABSCHLUSS
// ========================================

function pruefungAbschliessen(scrollen = true) {

    const code = schlosscodeErmitteln();

    const codeAnzeige =

        document.getElementById("schlosscode");


    codeAnzeige.textContent = "";


    code.split("").forEach(function (ziffer) {

        const element = document.createElement("span");

        element.textContent = ziffer;

        codeAnzeige.appendChild(element);

    });


    // Eingabefelder sperren

    gefahrenFelder.forEach(function (feld) {

        feld.disabled = true;

    });


    const pruefenButton =

        document.getElementById("gefahren-pruefen");


    pruefenButton.disabled = true;

    pruefenButton.textContent =

        "EINSCHÄTZUNG BESTÄTIGT";


    // Fortschritt speichern

    fortschrittSpeichern(4);

    localStorage.setItem(

        abschlussSchluessel,

        "true"

    );


    anzeigen("pruefungsabschluss", scrollen);

}


// ========================================
// HINWEISSYSTEM – INHALTE
// ========================================

const hinweise = {

    1: [

        "Betrachtet alle vier Bilder einzeln. " +

        "Welche Gemeinsamkeit besitzen sie?",

        "Gesucht wird etwas, das auf vergangene " +

        "Ereignisse oder Handlungen hinweist.",

        "Was hinterlassen Personen, Tiere oder " +

        "Gegenstände, das später entdeckt werden kann?",

        "Das Lösungswort lautet SPUREN."

    ],


    2: [

        "Nicht jede Auffälligkeit stellt eine Gefahr dar. " +

        "Sucht nach nachvollziehbaren Erklärungen.",

        "Vergleicht die Fotos mit den Beobachtungsprotokollen " +

        "und der handschriftlichen Notiz.",

        "Überprüft, ob die Lieferung, die eingelagerten " +

        "Ersatzteile und die Wartungsarbeiten bestätigt werden.",

        "Achtet besonders auf widersprüchliche Informationen. " +

        "Eine einzelne Aufzeichnung ist noch kein " +

        "ausreichender Beweis."

    ],


    3: [

        "Unterscheidet bestätigte ungefährliche Vorgänge " +

        "von ungeklärten Auffälligkeiten.",

        "Die Warenannahme, der Lagerraum und die " +

        "Lüftungsanlage lassen sich durch reguläre " +

        "Vorgänge erklären.",

        "Im Forschungsbereich besteht eine ungeklärte " +

        "Auffälligkeit. Im Serverraum liegen widersprüchliche " +

        "Registrierungen vor. Im Technikraum besteht " +

        "eine weiterhin aktive Störung.",

        "Technikraum: hohe Gefahr. " +

        "Serverraum: mittlere Gefahr. " +

        "Forschungsbereich: geringe Gefahr."

    ]

};


// ========================================
// HINWEISSYSTEM – ELEMENTE
// ========================================

const hinweisFenster =

    document.getElementById("hinweis-fenster");


const hinweisTitel =

    document.getElementById("hinweis-titel");


const hinweisText =

    document.getElementById("hinweis-text");


const hinweisWeiter =

    document.getElementById("hinweis-weiter");


const hinweisZurueck =

    document.getElementById("hinweis-zurueck");


const hinweisSchliessen =

    document.getElementById("hinweis-schliessen");


// ========================================
// AKTUELLER HINWEIS
// ========================================

let aktuelleKategorie = 1;


let hinweisStufen = {

    1: 0,

    2: 0,

    3: 0

};


// ========================================
// HINWEIS ANZEIGEN
// ========================================

function hinweisAnzeigen(kategorie) {

    aktuelleKategorie = kategorie;

    const stufe = hinweisStufen[kategorie];


    hinweisTitel.textContent =

        "HINWEIS " + kategorie;


    hinweisText.textContent =

        hinweise[kategorie][stufe];


    hinweisFenster.hidden = false;


    hinweisZurueck.hidden =

        stufe === 0;


    hinweisWeiter.hidden =

        stufe >= hinweise[kategorie].length - 1;

}


// ========================================
// HINWEISBUTTONS
// ========================================

document.getElementById("hinweis-1")

    .addEventListener("click", function () {

        hinweisAnzeigen(1);

    });


document.getElementById("hinweis-2")

    .addEventListener("click", function () {

        hinweisAnzeigen(2);

    });


document.getElementById("hinweis-3")

    .addEventListener("click", function () {

        hinweisAnzeigen(3);

    });


// ========================================
// NÄCHSTER HINWEIS
// ========================================

hinweisWeiter.addEventListener("click", function () {

    if (

        hinweisStufen[aktuelleKategorie] <

        hinweise[aktuelleKategorie].length - 1

    ) {

        hinweisStufen[aktuelleKategorie]++;

    }

    hinweisAnzeigen(aktuelleKategorie);

});


// ========================================
// VORHERIGER HINWEIS
// ========================================

hinweisZurueck.addEventListener("click", function () {

    if (hinweisStufen[aktuelleKategorie] > 0) {

        hinweisStufen[aktuelleKategorie]--;

    }

    hinweisAnzeigen(aktuelleKategorie);

});


// ========================================
// HINWEISFENSTER SCHLIESSEN
// ========================================

hinweisSchliessen.addEventListener("click", function () {

    hinweisFenster.hidden = true;

});


// ========================================
// FORTSCHRITT WIEDERHERSTELLEN
// ========================================

function fortschrittLaden() {

    const fortschritt = Number(

        localStorage.getItem(speicherSchluessel) || 0

    );


    if (fortschritt >= 1) {

        loesungswortFeld.value = richtigesLoesungswort;

        loesungswortFeld.disabled = true;

        wortPruefenButton.disabled = true;

        wortPruefenButton.textContent = "BESTÄTIGT";

        anzeigen("umschlag-freigabe", false);

    }


    if (fortschritt >= 2) {

        anzeigen("aufgabe-2", false);

    }


    if (fortschritt >= 3) {

        anzeigen("aufgabe-3", false);

    }


    if (fortschritt >= 4) {

        gefahrenFelder.forEach(function (feld) {

            feld.value = gefahrenLoesungen[feld.id];

            feld.closest(".gefahren-bereich")

                .dataset.stufe = feld.value;

        });

        pruefungAbschliessen(false);

    }

}


fortschrittLaden();
