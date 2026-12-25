
// ========================================
// N.E.X.U.S. – PRÜFUNGSVORLAGE
// ========================================


// ========================================
// LÖSUNGEN
// ========================================


// HIER LÖSUNGSCODES EINFÜGEN



// ========================================
// HILFSFUNKTIONEN
// ========================================

function anzeigen(id) {

    const element =
        document.getElementById(id);

    element.hidden = false;

    element.scrollIntoView({

        behavior: "smooth",

        block: "nearest"

    });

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

    document.getElementById(id).hidden =
        !sichtbar;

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
// PRÜFUNGSAUFGABEN
// ========================================


// HIER JAVASCRIPT DER AUFGABEN EINFÜGEN



// ========================================
// HINWEISSYSTEM – INHALTE
// ========================================

const hinweise = {

    1: [

        "Erster Hinweis zur Aufgabe 1.",

        "Zweiter Hinweis zur Aufgabe 1."

    ],

    2: [

        "Erster Hinweis zur Aufgabe 2.",

        "Zweiter Hinweis zur Aufgabe 2."

    ],

    3: [

        "Erster Hinweis zur Aufgabe 3.",

        "Zweiter Hinweis zur Aufgabe 3."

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

    const stufe =
        hinweisStufen[kategorie];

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
