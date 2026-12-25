
// ========================================
// N.E.X.U.S. – CYBERSICHERHEIT
// ========================================


// ========================================
// LÖSUNGEN
// ========================================

const phishingCode = "235";

const richtigerEindringling = "boreal";

const gegenmassnahmeCode = "schutz";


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
// SCHRITT 1 – EINLEITUNG
// ========================================

const weiter1 =
    document.getElementById("weiter-1");


weiter1.addEventListener("click", function () {

    weiter1.hidden = true;

    anzeigen("schritt-2");

});


// ========================================
// SCHRITT 2 – NACHRICHTEN
// ========================================

const weiter2 =
    document.getElementById("weiter-2");


weiter2.addEventListener("click", function () {

    weiter2.hidden = true;

    anzeigen("schritt-3");

    document.getElementById("phishing-code").focus();

});


// ========================================
// SCHRITT 3 – PHISHING-KONTROLLE
// ========================================

const phishingEingabe =
    document.getElementById("phishing-code");

const phishingButton =
    document.getElementById("phishing-pruefen");


function pruefePhishing() {

    const eingabe =
        phishingEingabe.value.trim();


    if (eingabe === phishingCode) {

        fehlerAnzeigen("phishing-fehler", false);

        ausblenden("schritt-3");

        anzeigen("protokoll-bereich");

    } else {

        fehlerAnzeigen("phishing-fehler", true);

        phishingEingabe.focus();

    }

}


phishingButton.addEventListener(
    "click",
    pruefePhishing
);


phishingEingabe.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Enter") {

            event.preventDefault();

            pruefePhishing();

        }

    }
);
// ========================================
// SCHRITT 4 – ZUGRIFFSKONTROLLE
// ========================================

const eindringlingEingabe =
    document.getElementById("eindringling-name");

const eindringlingButton =
    document.getElementById("eindringling-pruefen");


// BENUTZERKONTO ÜBERPRÜFEN

function pruefeEindringling() {

    const eingabe =
        normalisieren(eindringlingEingabe.value);


    if (eingabe === richtigerEindringling) {

        fehlerAnzeigen(
            "eindringling-fehler",
            false
        );

        ausblenden("protokoll-bereich");

        anzeigen("schritt-4");

    } else {

        fehlerAnzeigen(
            "eindringling-fehler",
            true
        );

        eindringlingEingabe.focus();

    }

}


// BESTÄTIGUNGSBUTTON

eindringlingButton.addEventListener(
    "click",
    pruefeEindringling
);


// ENTER-TASTE

eindringlingEingabe.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Enter") {

            event.preventDefault();

            pruefeEindringling();

        }

    }
);

// ========================================
// AUSWAHL DER GEGENMASSNAHMEN
// ========================================

const richtigeMassnahmen = "257";

const massnahmenButton =
    document.getElementById("massnahmen-pruefen");


massnahmenButton.addEventListener(
    "click",
    function () {

        const auswahl = Array.from(

            document.querySelectorAll(
                'input[name="massnahme"]:checked'
            )

        )
        .map(feld => feld.value)
        .sort()
        .join("");


        if (auswahl === richtigeMassnahmen) {

            fehlerAnzeigen(
                "massnahmen-fehler",
                false
            );

            document.querySelectorAll(
                'input[name="massnahme"]'
            ).forEach(function (feld) {

                feld.disabled = true;

            });

            massnahmenButton.disabled = true;

            anzeigen("binaer-bereich");

        } else {

            fehlerAnzeigen(
                "massnahmen-fehler",
                true
            );

        }

    }
);

// ========================================
// SCHRITT 5 – GEGENMASSNAHMEN
// ========================================

const gegenmassnahmeEingabe =
    document.getElementById("gegenmassnahme-code");

const gegenmassnahmeButton =
    document.getElementById("gegenmassnahme-pruefen");


function pruefeGegenmassnahme() {

    const eingabe =
        normalisieren(gegenmassnahmeEingabe.value);


    if (
        eingabe === normalisieren(gegenmassnahmeCode)
    ) {

        fehlerAnzeigen(
            "gegenmassnahme-fehler",
            false
        );

        ausblenden("schritt-4");

        anzeigen("bestaetigung");

    } else {

        fehlerAnzeigen(
            "gegenmassnahme-fehler",
            true
        );

        gegenmassnahmeEingabe.focus();

    }

}


gegenmassnahmeButton.addEventListener(
    "click",
    pruefeGegenmassnahme
);


gegenmassnahmeEingabe.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Enter") {

            event.preventDefault();

            pruefeGegenmassnahme();

        }

    }
);


// ========================================
// PRÜFUNG ABSCHLIESSEN
// ========================================

const weiter3 =
    document.getElementById("weiter-3");


weiter3.addEventListener("click", function () {

    const fortschritt =
        Number(
            localStorage.getItem("nexusFortschritt")
        ) || 1;


    // Prüfung 05 – Analyse freischalten

    if (fortschritt < 5) {

        localStorage.setItem(
            "nexusFortschritt",
            "5"
        );

    }


    ausblenden("schritt-1");

    ausblenden("schritt-2");

    ausblenden("bestaetigung");

    anzeigen("abschluss-bereich");

});


// ========================================
// HINWEISSYSTEM – INHALTE
// ========================================

const hinweise = {

    1: [

        "Hinweis 1 zur Nachrichtenkontrolle.",

        "Weiterer Hinweis zur Nachrichtenkontrolle."

    ],

    2: [

        "Hinweis 1 zu den Zugriffsprotokollen.",

        "Weiterer Hinweis zu den Zugriffsprotokollen."

    ],

    3: [

        "Hinweis 1 zu den Gegenmaßnahmen.",

        "Weiterer Hinweis zu den Gegenmaßnahmen."

    ]

};


// ========================================
// HINWEISSYSTEM – ELEMENTE
// ========================================

const hinweis1 =
    document.getElementById("hinweis-1");

const hinweis2 =
    document.getElementById("hinweis-2");

const hinweis3 =
    document.getElementById("hinweis-3");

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

hinweis1.addEventListener("click", function () {

    hinweisAnzeigen(1);

});


hinweis2.addEventListener("click", function () {

    hinweisAnzeigen(2);

});


hinweis3.addEventListener("click", function () {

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
