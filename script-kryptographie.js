
// ========================================
// N.E.X.U.S. – KRYPTOGRAPHIE
// ========================================


// Elemente

const weiterButton =
    document.getElementById("weiter-button");

const passwortBereich =
    document.getElementById("passwort-bereich");

const loesungswort =
    document.getElementById("loesungswort");

const passwortButton =
    document.getElementById("passwort-button");

const passwortFehler =
    document.getElementById("passwort-fehler");

const abschlussBereich =
    document.getElementById("abschluss-bereich");


// ========================================
// WEITER
// ========================================

weiterButton.addEventListener("click", function () {

    passwortBereich.style.display = "block";

    weiterButton.style.display = "none";

    loesungswort.focus();

});


// ========================================
// PASSWORT PRÜFEN
// ========================================

function pruefeLoesungswort() {

    const eingabe =
        loesungswort.value.trim().toLowerCase();

    if (eingabe === "regenbogen") {

        passwortFehler.style.display = "none";

        passwortBereich.style.display = "none";

        abschlussBereich.style.display = "block";


        // Prüfung 2 freischalten

        const aktuellerFortschritt =
            Number(
                localStorage.getItem(
                    "nexusFortschritt"
                )
            ) || 1;

        if (aktuellerFortschritt < 2) {

            localStorage.setItem(
                "nexusFortschritt",
                "2"
            );

        }

    } else {

        passwortFehler.style.display = "block";

    }

}


// Bestätigungsbutton

passwortButton.addEventListener(
    "click",
    pruefeLoesungswort
);


// Enter-Taste

loesungswort.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Enter") {

            pruefeLoesungswort();

        }

    }
);


// ========================================
// NAVIGATION
// ========================================

const dropdown =
    document.querySelector(".nav-dropdown");

const dropdownButton =
    document.querySelector(".nav-dropdown-button");


if (dropdown && dropdownButton) {

    dropdownButton.addEventListener(
        "click",
        function () {

            dropdown.classList.toggle("offen");

        }
    );

    document.addEventListener(
        "click",
        function (event) {

            if (!dropdown.contains(event.target)) {

                dropdown.classList.remove("offen");

            }

        }
    );

}


// ========================================
// N.E.X.U.S. – HINWEISSYSTEM
// ========================================


// ========================================
// HINWEISTEXTE
// ========================================

const kryptoHinweise = {

    // HINWEISBUTTON 1

    1: [

        "Zuerst solltet ihr den Dekodierschlüssel vervollständigen.",

        "Die Zeichen wechseln sich immer in der gleichen Reihenfolge ab und die Striche um die Symbole nehmen im Urzeigersinn zu."

    ],


    // HINWEISBUTTON 2

    2: [

        "Hier habt ihr den entschlüsselten Einführungstext:",

        "Im ersten Rätzel verstecken sich in jedem Vers Zahlen, welche euch das erste Schloss knacken lassen. Das zweite Rätzel enthält das Passwort, um diese Prüfung digital abzuschließen und die nächste freizuschalten. Viel Erfolg!",

        "Hier der Text für das erste Rätzel",

        "Die folgenden Personen hinterließen ihre Spuren: Verschlüsselte Zeichen zu knacken ist eine Herausforderung nimm dir Elizabeth Smith Friedman zum Vorbild die verschiedene Enigma-Maschinen knackte. In der Baker Street zu Hause waren Sherlock Holmes Beobachtungskünste legändär. Ein berühmter Polyglott war Giuseppe Mezzofanti, auch für euch können viele Sprachen Hilfreich sein. Die technische Reise von Kevin Mitnick begann schon früh, solch ein Experte ist für euer Team sehr nützlich. Um durch geschickte Schlussfolgerungen zum Ziel zu kommen nehmt euch ein Beispiel an Nancy Drew die in mehreren Geschichten ihre Fähigkeiten beweist. Nick Fury versammelte die Avengers weil jeder mit seinen besonderen Fähigkeiten für das Team wichtig war. Versteht ihr all ihre Methoden, versteht ihr auch die Sprache der Schatten.",

        "Hier der Text für das zweite Rätzel",

        "Wenn ihr die Spuren der Personen gefunden habt verfolgt ihr als nächstes die der Farben: Eure Spur beginnt an einem Feld mit Mohn, führt zu einem Kürbisfeld, vorbei an blühendem Löwenzahn und einer mit Efeu überwucherten Mauer. An einem See mit klarem Wasser macht ihr Halt. Trotz des inzwischen dunklen Himmels verfolgt ihr sie weiter, zu einem Feld mit blühendem Lavendel. Doch eure Suche macht erst Sinn wenn ihr erkennt was die Spuren verbindet."

    ],


    // HINWEISBUTTON 3

    3: [

        "Hilfestellungen für Rätzel 1:",

        "Der erste Satz sagt euch das die Zahlen etwas mit den genannten Personen zu tun haben. Wenn ihr die richtigen Schlüsse zieht findet ihr für jede Person eine Zahl. Ihr dürft natürlich gern google oder ähnliches Befragen. Dazu müsst ihr vielleicht mit den Suchbegriffen ein bisschen Probieren. ",

        "Bei der ersten Zahl geht es um die Anzahl der von E.S.Fiedmann geknackten Enigma-Maschinen.",

        "Richtige Lösung: 3",

        "Hier braucht ihr die Hausnummer von Sherlock Holmes, ohne den Buchstaben.",

        "Richtige Lösung: 221",

        "Hier ist die Zahl der Sprachen gemeint die der Biograf von Giuseppe Mezzofanti nennt.",

        "Richtige Lösung: 38",

        "Sucht direkt danach in welchem Alter Kevin Mitnick seinen ersten Hack beging",

        "Richtige Lösung: 12",

        "Die Hauptreihe der der Nancy Drew Mystery Stories umfasst ... Bände.",

        "Richtige Lösung: 175",

        "Hier ist die Mitglieder Anzahl der ersten Avangers Gruppe gemeint.",

        "Richtige Lösung: 6",

        "In der letzen Zeile ist der Hinweis was ihr mit den Ergebnissen machen müsst um die Finale Zahl heraus zu bekommen.",

        "all ihre Methoden sagt euch das ihr die Ergebnisse Addieren müsst.",

        "Richtige Lösung: 455"



    ],


    // HINWEISBUTTON 4

    4: [

        "Hilfestellung für Rätzel 2:",

        "Platzhalter für einen weiteren Hinweis."

    ]

};


// ========================================
// ELEMENTE DES HINWEISSYSTEMS
// ========================================

const hinweisFenster =
    document.getElementById("hinweis-fenster");

const hinweisTitel =
    document.getElementById("hinweis-titel");

const hinweisText =
    document.getElementById("hinweis-text");

const hinweisSchliessen =
    document.getElementById("hinweis-schliessen");

const hinweisWeiter =
    document.getElementById("hinweis-weiter");

const hinweisZurueck =
    document.getElementById("hinweis-zurueck");


// ========================================
// AKTUELLER HINWEIS
// ========================================

let aktiveHinweisNummer = 1;

let aktuelleHinweisSeite = 0;


// ========================================
// HINWEIS AKTUALISIEREN
// ========================================

function hinweisAktualisieren() {

    const hinweisReihe =
        kryptoHinweise[aktiveHinweisNummer];


    // Überschrift

    hinweisTitel.textContent =
        "HINWEIS " + aktiveHinweisNummer;


    // Hinweistexte

    hinweisText.textContent =
        hinweisReihe[aktuelleHinweisSeite];


    // Zurück-Button nur anzeigen,
    // wenn ein vorheriger Hinweis existiert.

    hinweisZurueck.hidden =
        aktuelleHinweisSeite === 0;


    // Weiter-Button nur anzeigen,
    // wenn ein weiterer Hinweis existiert.

    hinweisWeiter.hidden =
        aktuelleHinweisSeite >= hinweisReihe.length - 1;


    // Textbereich nach oben scrollen

    hinweisText.scrollTop = 0;

}


// ========================================
// HINWEIS ÖFFNEN
// ========================================

function hinweisAnzeigen(nummer) {

    aktiveHinweisNummer = nummer;

    aktuelleHinweisSeite = 0;

    hinweisAktualisieren();

    hinweisFenster.hidden = false;

}


// ========================================
// HINWEISBUTTONS AKTIVIEREN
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


document.getElementById("hinweis-4")
    .addEventListener("click", function () {

        hinweisAnzeigen(4);

    });


// ========================================
// NÄCHSTER HINWEIS
// ========================================

hinweisWeiter.addEventListener("click", function () {

    const hinweisReihe =
        kryptoHinweise[aktiveHinweisNummer];

    if (aktuelleHinweisSeite < hinweisReihe.length - 1) {

        aktuelleHinweisSeite++;

        hinweisAktualisieren();

    }

});


// ========================================
// VORHERIGER HINWEIS
// ========================================

hinweisZurueck.addEventListener("click", function () {

    if (aktuelleHinweisSeite > 0) {

        aktuelleHinweisSeite--;

        hinweisAktualisieren();

    }

});


// ========================================
// HINWEISFENSTER SCHLIESSEN
// ========================================

hinweisSchliessen.addEventListener("click", function () {

    hinweisFenster.hidden = true;

});


// Hinweisfenster mit Escape schließen

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        hinweisFenster.hidden = true;

    }

});
