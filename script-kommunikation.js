
// ========================================
// N.E.X.U.S. – KOMMUNIKATION
// ========================================


// ========================================
// RICHTIGE ANTWORTEN
// ========================================

const richtigeAntworten = [

    "-.. .-.  . .-.. .. .- …  .-- .. -. - . .-.",

    "-- ..- - - . .-. -- .- .-..  .- --  …. .- .-.. --..",

    ".- . .-. --.. - . ..-. .- -.-. …. - .- --. ..- -.",

    "… .. .-.. -… . .-. -- --- -. -..",

    "(...)  () (…....)",

    "...- .. -.- - --- .-.  ..-. .- .-.. -.- . -. -… . .-. --.",

    "-.. . -..- - . .-."

];


// ========================================
// HINWEISTEXTE
// ========================================

const hinweise = {

    // HINWEIS 1

    1: [

        "auf dem Gesuchten Umschlag ist das Symbol für die Gebärdensprache.",

        "die Richtigen Zahlen für den Schalter findet ihr im Begrüßungsschreiben."

    ],


    // HINWEIS 2

    2: [

        "Die Nachicht habt ihr mit dem Umschlag bekommen. Schaut genau hin.",

        "Nutzt doch die Lampe an einem der Stifte.",

        "Auf dem Umschlag verteilt sind Puzzelteile auf denen die Nachicht mit unsichtbarer Tinte geschrieben ist.",

        "Um die Nachicht entschlüsseln zu können müsst ihr erst die Puzzelteile ausschneiden und richtig zusammensetzen.",

        "aus dem Puzel entsteht ein 6 Eck",

        "nun könnt ihr die Nachicht übersetzen, wenn ihr auf Grund eines Schreibfehlers etwas nicht lesen könnt macht mit einem anderen Wort weiter.",

        "Übersetzter Text: Dexter",
        
        " Dr. Elias Winter nimmt aktuell an einer Fachtagung für Ärtzte im Hotel Silbermond und übernachtet im Zimmer 307. Er hat kurze rote Harre und ein Muttermal am Halz. Die Fachtagung geht 3 Tage. Beseitigen sie diesen Aroganten Mistkerl bevor er noch mehr Menschen das Leben zerstört. ",

        " Viktor Falkenberg"

    ],


    // HINWEIS 3

    3: [

        "über jedem Eingabefeld seht ihr welche Information ihr dort als Morsezeichen eintippen müsst. Alles was ihr dazu braucht steht in der Aufgabenstellung oder in eurer Unterlagen.",

        "Feld Zielperson: Dr Elias Winter",

        "Übersetzung: -.. .-.  . .-.. .. .- …  .-- .. -. - . .-.",

        "Feld Erkennungsmerkmal: Muttermal am Halz",

        "Übersetzung: -- ..- - - . .-. -- .- .-..  .- --  …. .- .-.. --..",

        "Feld besucht: Ärztefachtagung",

        "Übersetzung: .- . .-. --.. - . ..-. .- -.-. …. - .- --. ..- -.",

        "Feld Hotel: Silbermond",

        "Übersetzung: … .. .-.. -… . .-. -- --- -. -..",

        "Feld: Zimmernummer: 307",

        "Übersetzung: (...)  () (…....)",

        "Feld Auftraggeber: Viktor Falkenberg",

        "Übersetzung: ...- .. -.- - --- .-.  ..-. .- .-.. -.- . -. -… . .-. --.",

        "Feld Code Name Auftragskiller: Dexter",

        "Übersetzung: -.. . -..- - . .-."

    ]

};


// ========================================
// HILFSFUNKTIONEN
// ========================================

function anzeigen(id) {

    const element =
        document.getElementById(id);

    if (!element) {
        return;
    }

    element.classList.remove("versteckt");

    element.scrollIntoView({

        behavior: "smooth",

        block: "start"

    });

}


function normalisieren(text) {

    return text

        .trim()

        .toLocaleLowerCase("de-DE")

        .replace(/\s+/g, " ");

}


// ========================================
// SCHRITT 1 – ERSTE AUDIONACHRICHT
// ========================================

document.getElementById("weiter-1")
    .addEventListener("click", function () {

        this.disabled = true;

        anzeigen("schritt-2");

    });


// ========================================
// SCHRITT 2 – DIGITALER SCHALTER
// ========================================

// Anfangseinstellung: 000

const ziffern = [0, 0, 0];

let schalterEntsperrt = false;


// Zahlenräder aktualisieren

function aktualisiereSchalter() {

    ziffern.forEach(function (zahl, index) {

        document.getElementById(

            "ziffer-" + index

        ).textContent = zahl;

    });

}


// ========================================
// PLUS-BUTTONS
// ========================================

document.querySelectorAll(".rad-plus")
    .forEach(function (button) {

        button.addEventListener("click", function () {

            if (schalterEntsperrt) {
                return;
            }

            const index =
                Number(button.dataset.rad);

            ziffern[index] =
                (ziffern[index] + 1) % 10;

            aktualisiereSchalter();

        });

    });


// ========================================
// MINUS-BUTTONS
// ========================================

document.querySelectorAll(".rad-minus")
    .forEach(function (button) {

        button.addEventListener("click", function () {

            if (schalterEntsperrt) {
                return;
            }

            const index =
                Number(button.dataset.rad);

            ziffern[index] =
                (ziffern[index] + 9) % 10;

            aktualisiereSchalter();

        });

    });


// ========================================
// ZUGANGSCODE BESTÄTIGEN
// ========================================

document.getElementById("schalter-pruefen")
    .addEventListener("click", function () {

        const code = ziffern.join("");

        const fehlermeldung =
            document.getElementById(
                "schalter-fehler"
            );


        // Falscher Code

        if (code !== "769") {

            fehlermeldung.style.display = "block";

            return;

        }


        // Richtiger Code

        schalterEntsperrt = true;

        fehlermeldung.style.display = "none";

        this.disabled = true;


        // Zahlenschalter grün hervorheben

        document.getElementById("zahlenschalter")
            .classList.add("entsperrt");


        // Zahlenräder deaktivieren

        document.querySelectorAll(
            ".rad-plus, .rad-minus"
        ).forEach(function (button) {

            button.disabled = true;

        });


        // Zweite Audionachricht anzeigen

        anzeigen("audio-2-bereich");


        // Zweite Audionachricht abspielen

        const audio2 =
            document.getElementById("audio-2");

        audio2.play().catch(function () {

            // Falls der Browser automatisches
            // Abspielen verhindert, kann die
            // Aufnahme manuell gestartet werden.

        });

    });


// ========================================
// WEITER NACH AUDIO 2
// ========================================

document.getElementById("weiter-2")
    .addEventListener("click", function () {

        this.disabled = true;

        anzeigen("schritt-3");

    });


// ========================================
// SCHRITT 3 – INFORMATIONEN ÜBERMITTELN
// ========================================

function pruefeAntworten() {

    const pruefenButton =
        document.getElementById(
            "antworten-pruefen"
        );

    if (pruefenButton.disabled) {
        return;
    }


    const eingaben = [

        document.getElementById("antwort-1").value,

        document.getElementById("antwort-2").value,

        document.getElementById("antwort-3").value,

        document.getElementById("antwort-4").value,

        document.getElementById("antwort-5").value,

        document.getElementById("antwort-6").value,

        document.getElementById("antwort-7").value

    ];


    const fehlermeldung =
        document.getElementById(
            "antworten-fehler"
        );


    // Prüfen, ob alle Felder ausgefüllt sind

    const alleAusgefuellt = eingaben.every(
        function (eingabe) {

            return normalisieren(eingabe) !== "";

        }
    );


    if (!alleAusgefuellt) {

        fehlermeldung.textContent =
            "Bitte füllt alle Eingabefelder aus.";

        fehlermeldung.style.display = "block";

        return;

    }


    // Alle drei Antworten vergleichen

    const alleRichtig = eingaben.every(
        function (eingabe, index) {

            return normalisieren(eingabe) ===
                normalisieren(richtigeAntworten[index]);

        }
    );


    // Falsche Antwort

    if (!alleRichtig) {

        fehlermeldung.textContent =
            "Übermittlung fehlgeschlagen. " +
            "Überprüft eure Angaben.";

        fehlermeldung.style.display = "block";

        return;

    }


    // Alle Antworten richtig

    fehlermeldung.style.display = "none";


    // Eingabefelder deaktivieren

    for (let i = 1; i <= 7; i++) {

        document.getElementById(

            "antwort-" + i

        ).disabled = true;

    }


    // Bestätigungsbutton deaktivieren

    pruefenButton.disabled = true;


    // Bestätigungscode anzeigen

    anzeigen("bestaetigung");

}


// ========================================
// NACHRICHT ÜBERMITTELN
// ========================================

document.getElementById("antworten-pruefen")
    .addEventListener("click", pruefeAntworten);


// ========================================
// ENTER-TASTE
// ========================================

for (let i = 1; i <= 7; i++) {

    document.getElementById("antwort-" + i)
        .addEventListener("keydown", function (event) {

            if (event.key === "Enter") {

                event.preventDefault();

                pruefeAntworten();

            }

        });

}


// ========================================
// SCHRITT 4 – PRÜFUNG ABSCHLIESSEN
// ========================================

document.getElementById("weiter-3")
    .addEventListener("click", function () {

        this.disabled = true;


        // Gespeicherten Fortschritt laden

        const aktuellerFortschritt =

            Number(

                localStorage.getItem(
                    "nexusFortschritt"
                )

            ) || 1;


        // Prüfung 4 freischalten

        if (aktuellerFortschritt < 4) {

            localStorage.setItem(

                "nexusFortschritt",

                "4"

            );

        }


        // Abschlussbereich anzeigen

        anzeigen("abschluss-bereich");

    });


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

                    "aria-expanded",

                    "false"

                );

            }

        }
    );

}


// ========================================
// HINWEISSYSTEM
// ========================================

const hinweisButtons =
    document.querySelectorAll(
        ".hinweis-buttons button"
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

const hinweisWeiter =
    document.getElementById(
        "hinweis-weiter"
    );

const hinweisZurueck =
    document.getElementById(
        "hinweis-zurueck"
    );

const hinweisSchliessen =
    document.getElementById(
        "hinweis-schliessen"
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


    // Zurück-Button

    hinweisZurueck.hidden =
        aktuelleHinweisSeite === 0;


    // Weiter-Button

    hinweisWeiter.hidden =
        aktuelleHinweisSeite >=
        hinweisReihe.length - 1;


    // Text nach oben scrollen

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


        if (
            aktuelleHinweisSeite <
            hinweisReihe.length - 1
        ) {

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

                    "aria-expanded",

                    "false"

                );

            }

        }

    }
);
