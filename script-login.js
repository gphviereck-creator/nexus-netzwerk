// ========================================
// N.E.X.U.S. – LOGIN SYSTEM
// ========================================


// Richtige Zugangsdaten
const richtigeDaten = {
    teamname: "Geisterfüchse",
    passwort: "NightEyeseXistUnseenSentinls"
};


// Elemente der Login-Seite
const teamnameInput = document.getElementById("teamname");
const passwortInput = document.getElementById("passwort");
const loginButton = document.getElementById("login-button");
const loginFehler = document.getElementById("login-fehler");


// Fehlernachricht beim Start verstecken
loginFehler.style.display = "none";


// Login-Button
loginButton.addEventListener("click", function (event) {
    event.preventDefault();
    loginFehler.style.display = 
    "none";

    const teamname = teamnameInput.value.trim();
    const passwort = passwortInput.value;


    // Zugangsdaten überprüfen
    if (
        teamname === richtigeDaten.teamname &&
        passwort === richtigeDaten.passwort
    ) {

        // Zugang gewährt
        window.location.href = "netzwerk.html";

    } else {

        // Zugang verweigert
        loginFehler.style.display = "block";

    }

});
// =====================================
// N.E.X.U.S. - HINWEISSYSTEM
// =====================================

// Hinweistexte

const hinweise = {
    team: [
        "Überprüft eure persönlichen Agentenausweise.",
        "richtige Eingabe: Geisterfüchse"
    ],

    passwort: [
        "Ihr braucht das Begrüßungsschreiben",
        "Wenn ihr genau hin seht, sind in einigen Absätzen ein paar Buchstaben in anderer Farbe geschrieben. Dort findet ihr jeweils ein Wort.",
        "Wenn ihr die Worte richtig anordnet erfahrt ihr was N.E.X.U.S. bedeutet. (gebt alles ohne Leerzeichen ein)",
        "richtige Eingabe: NightEyeseXistUnseenSentinls"
    ]
};

// Elemente des Hinweissystems

const hinweisTeam = document.getElementById("hinweis-team");
const hinweisPasswort = document.getElementById("hinweis-passwort");
const hinweisFenster = document.getElementById("hinweis-fenster");
const hinweisTitel = document.getElementById("hinweis-titel");
const hinweisText = document.getElementById("hinweis-text");
const hinweisWeiter = document.getElementById("hinweis-weiter");
const hinweisSchliessen = document.getElementById("hinweis-schliessen");

// Aktueller Hinweis

let aktuelleKategorie = "team";

let hinweisStufen = {
    team: 0,
    passwort: 0
};

// Hinweis anzeigen

function hinweisAnzeigen(kategorie) {

    aktuelleKategorie = kategorie;

    if (kategorie === "team") {
        hinweisTitel.textContent = "Hinweis zum Teamnamen";
    } else {
        hinweisTitel.textContent = "Hinweis zum Passwort";
    }

    hinweisText.textContent =
        hinweise[kategorie][hinweisStufen[kategorie]];

    hinweisFenster.hidden = false;

    hinweisWeiter.hidden =
        hinweisStufen[kategorie] >=
        hinweise[kategorie].length - 1;
}

// Teamname-Hinweis öffnen

hinweisTeam.addEventListener("click", function () {
    hinweisAnzeigen("team");
});

// Passwort-Hinweis öffnen

hinweisPasswort.addEventListener("click", function () {
    hinweisAnzeigen("passwort");
});

// Nächsten Hinweis anzeigen

hinweisWeiter.addEventListener("click", function () {

    if (
        hinweisStufen[aktuelleKategorie] <
        hinweise[aktuelleKategorie].length - 1
    ) {
        hinweisStufen[aktuelleKategorie]++;
    }

    hinweisAnzeigen(aktuelleKategorie);
});

// Hinweisfenster schließen

hinweisSchliessen.addEventListener("click", function () {
    hinweisFenster.hidden = true;
});