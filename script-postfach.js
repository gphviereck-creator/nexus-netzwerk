// ========================================
// N.E.X.U.S. – POSTFACH
// ========================================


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
// PASSWORTKONTROLLE
// ========================================

const passwortFenster =
    document.getElementById("passwort-fenster");

const postfachPasswort =
    document.getElementById("postfach-passwort");

const passwortButton =
    document.getElementById("passwort-button");

const passwortFehler =
    document.getElementById("passwort-fehler");

const nachrichtenBereich =
    document.getElementById("nachrichten-bereich");


// ========================================
// PASSWORT PRÜFEN
// ========================================

function pruefePasswort() {

    const eingabe =
        postfachPasswort.value.trim().toLowerCase();


    if (eingabe === "cipher") {

        passwortFehler.style.display = "none";

        passwortFenster.hidden = true;

        nachrichtenBereich.hidden = false;

    } else {

        passwortFehler.style.display = "block";

        postfachPasswort.focus();

    }

}


// ========================================
// BESTÄTIGUNGSBUTTON
// ========================================

passwortButton.addEventListener(
    "click",
    pruefePasswort
);


// ========================================
// ENTER-TASTE
// ========================================

postfachPasswort.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Enter") {

            event.preventDefault();

            pruefePasswort();

        }

    }
);

// ========================================
// NACHRICHTEN – INHALTE
// ========================================

const nachrichten = {

    1: {
        titel: "Systemnachicht",
        absender: "internes-netzwerk@nexuss.ne",
        datum: "24.12.2026",
        betreff: "Neuerung",
        text: "Mit Beginn des nächsten Jahres ändern sich viele Bedienelemente. Klickt sofort auf unten stehenden Link und schaut euch das bereitgestellte Informationsvidio dafür an. Link:......"
    },

    2: {
        titel: "Interne Information",
        absender: "systemverwaltung@nexus.ne",
        datum: "24.12.2026",
        betreff: "Geplante Wartungsarbeiten",
        text: "Sehr geehrte Rekruten, im Rahmen der regelmäßigen Instandhaltung unseres internen Netzwerkes werden am kommenden Wochenende planmäßige Wartungsarbeiten durchgeführt. Während dieses Zeitraumes kann es vorübergehend zu Einschränkungen bei der Nutzung des Archivs kommen. Das Prüfungsmodul bleibt weiterhin verfügbar. Eine Handlung eurerseits ist nicht erforderlich."
    },

    3: {
        titel: "Ghost",
        absender: "wächter-ghost@nexus.ne",
        datum: "23.12.2026",
        betreff: "Hinweis zur kommenden Ausbildung",
        text: "Irgendeine Erklärung (kann später hinzugefügt werden)"
    },

    4: {
        titel: "Cipher",
        absender: "agent-cipher@nexus.com",
        datum: "23.12.2026",
        betreff: "Zugangsberechtigung",
        text: "Hallo Rekrutenteam Geisterfüchse. Um eine Reibungslose Ausbildung zu garantieren, wurde mir Aufgetragen eure Daten in unser System einzupflegen. Dazu benötige ich von jedem von euch folgende Informationen: Persönliche Agenten-ID, eingescannter Fingerabdruck und eure aktuellen Log-in-Daten. Bitte sendet mir alles so schnell wie möglich nach erhalt dieser Nachicht per E-Mail zurück. Hochachtungsvoll Cipher "
    },

    5: {
        titel: "Sicherheitswarnung",
        absender: "abteilung-cybersicherheit@nexus.ne",
        datum: "25.12.2026",
        betreff: "Sicherheitsvorfall",
        text: "Achtung, an alle Mitglieder von N.E.X.U.S., wir haben einen unbefugten Zugriff auf unser System registriert. Nach bisherigen Erkenntnissen ist eines unserer Mitglieder einer gefälschten Nachicht zum Opfer gefallen, wodurch sich eine nicht autorisierte Person Zugang zum internen Netzwerk verschaffen konnte. Nun gilt es, den entstandenen Schaden zu ermitteln und entsprechende Gegenmaßnahmen einzuleiten. Bis wir eine Entwarnung herausgeben, achtet bitte besonders auf eure Aktivitäten innerhalb unseres Netzwerks. Abteilung für Cybersicherheit"
    }

};


// ========================================
// NACHRICHTEN – ELEMENTE
// ========================================

const nachrichtButtons =
    document.querySelectorAll(".nachricht-button");

const nachrichtStart =
    document.getElementById("nachricht-start");

const nachrichtInhalt =
    document.getElementById("nachricht-inhalt");

const nachrichtTitel =
    document.getElementById("nachricht-titel");

const nachrichtAbsender =
    document.getElementById("nachricht-absender");

const nachrichtDatum =
    document.getElementById("nachricht-datum");

const nachrichtBetreff =
    document.getElementById("nachricht-betreff");

const nachrichtText =
    document.getElementById("nachricht-text");


// ========================================
// NACHRICHT ÖFFNEN
// ========================================

function oeffneNachricht(nummer) {

    const nachricht = nachrichten[nummer];


    // Startanzeige ausblenden

    nachrichtStart.hidden = true;

    nachrichtInhalt.hidden = false;


    // Nachrichteninhalt anzeigen

    nachrichtTitel.textContent =
        nachricht.titel;

    nachrichtAbsender.textContent =
        nachricht.absender;

    nachrichtDatum.textContent =
        nachricht.datum;

    nachrichtBetreff.textContent =
        nachricht.betreff;

    nachrichtText.textContent =
        nachricht.text;


    // Aktive Nachricht markieren

    nachrichtButtons.forEach(function (button) {

        button.classList.remove("aktiv");

        if (button.dataset.nachricht === String(nummer)) {

            button.classList.add("aktiv");

        }

    });

}


// ========================================
// NACHRICHTENBUTTONS
// ========================================

nachrichtButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const nummer =
            button.dataset.nachricht;

        oeffneNachricht(nummer);

    });

});