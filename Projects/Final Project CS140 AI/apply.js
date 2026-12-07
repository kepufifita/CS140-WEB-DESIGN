// AI disclosure: this form script was written with help from Claude (AI assistant).
// The original version was built step by step in class; this enhanced version adds
// per-field error messages, a character counter, and an acceptance letter.

const form = document.getElementById("uaForm");
const result = document.getElementById("result");
const why = document.getElementById("why");
const whyCount = document.getElementById("why-count");

// Known heroes from the series: hero name -> [quirk, real name].
// Keys are written in lowercase with no spaces or punctuation (see simplify() below).
const knownHeroes = {
    "deku":                          ["One For All", "Izuku Midoriya"],
    "dynamight":                     ["Explosion", "Katsuki Bakugo"],
    "greatexplosionmurdergoddynamight": ["Explosion", "Katsuki Bakugo"],
    "shoto":                         ["Half-Cold, Half-Hot", "Shoto Todoroki"],
    "endeavor":                      ["Hellflame", "Enji Todoroki"],
    "hawks":                         ["Fierce Wings", "Keigo Takami"],
    "chargebolt":                    ["Electrification", "Denki Kaminari"],
    "uravity":                       ["Zero Gravity", "Ochaco Uraraka"],
    "tsukuyomi":                     ["Dark Shadow", "Fumikage Tokoyami"],
    "creati":                        ["Creation", "Momo Yaoyorozu"],
    "cantstoptwinkling":             ["Navel Laser", "Yuga Aoyama"],
    "eraserhead":                    ["Erasure", "Shota Aizawa"],
    "redriot":                       ["Hardening", "Eijiro Kirishima"],
    "froppy":                        ["Frog", "Tsuyu Asui"],
    "invisiblegirl":                 ["Invisibility", "Toru Hagakure"],
    "lemillion":                     ["Permeation", "Mirio Togata"],
    "mtlady":                        ["Gigantification", "Yu Takeyama"],
    "realsteel":                     ["Steel", "Tetsutetsu Tetsutetsu"],
    "battlefist":                    ["Big Fist", "Itsuka Kendo"],
    "sugarman":                      ["Sugar Rush", "Rikido Sato"],
    "ingenium":                      ["Engine", "Tenya Iida"],
    "earphonejack":                  ["Earphone Jack", "Kyoka Jiro"],
    "cellophane":                    ["Tape", "Hanta Sero"],
    "pinky":                         ["Acid", "Mina Ashido"],
    "tailman":                       ["Tail", "Mashirao Ojiro"],
    "tentacole":                     ["Dupli-Arms", "Mezo Shoji"],
    "grapejuice":                    ["Pop Off", "Minoru Mineta"],
    "anima":                         ["Anivoice", "Koji Koda"]
};

// Make "Mt. Lady", "mt lady", and "MT LADY" all turn into "mtlady"
function simplify(text) {
    return text.toLowerCase().replace(/[^a-z0-9]/g, "");
}

// Show (or clear) the error message under one field.
// Returns true if the field is OK, false if it has a problem.
function showError(errorId, message) {
    const errorBox = document.getElementById(errorId);
    errorBox.textContent = message;
    errorBox.closest(".form-row").classList.toggle("invalid", message !== "");
    return message === "";
}

// Check one required text box. .trim() removes extra spaces so "   " counts as empty.
function checkText(id, label) {
    const value = document.getElementById(id).value.trim();
    return showError(id + "-error", value === "" ? "Please enter your " + label + "." : "");
}

// Live character counter for the textarea
why.addEventListener("input", function () {
    whyCount.textContent = why.value.length + " / " + why.maxLength;
});

// Clear a field's error as soon as the user types in it (or picks a quirk)
["Name", "heroName", "quirk"].forEach(function (id) {
    document.getElementById(id).addEventListener("input", function () {
        showError(id + "-error", "");
    });
});

form.addEventListener("submit", function (event) {
    event.preventDefault();   // stops the page from reloading

    const course = document.querySelector('input[name="choose_class"]:checked');
    const promise = document.getElementById("promise").checked;

    // Check every field (not stopping at the first problem) so all errors show at once
    const checks = [
        checkText("Name", "name"),
        checkText("heroName", "hero name"),
        showError("quirk-error", document.getElementById("quirk").value === "" ? "Please choose a quirk." : ""),
        showError("course-error", course === null ? "Please pick a course." : ""),
        showError("promise-error", promise ? "" : "You have to promise to go beyond!")
    ];

    if (checks.includes(false)) {
        result.className = "error-box";
        result.textContent = "Please fix the highlighted fields!";
        // Move focus to the first field with a problem
        const firstBad = form.querySelector(".invalid input, .invalid select, .invalid textarea");
        if (firstBad) firstBad.focus();
        return;
    }

    // Success: build an acceptance letter.
    // textContent (not innerHTML) is used for user input so nobody can inject HTML.
    const name = document.getElementById("Name").value.trim();
    const heroName = document.getElementById("heroName").value.trim();
    const quirk = document.getElementById("quirk").value.trim();
    const reason = why.value.trim();

    const letter = document.createElement("div");
    letter.className = "letter";

    // Is this a real hero from the series, with their real quirk?
    const known = knownHeroes[simplify(heroName)];
    const isReturningHero = known !== undefined && known[0] === quirk;

    const title = document.createElement("h3");
    const intro = document.createElement("p");
    if (isReturningHero) {
        title.textContent = "Welcome back, " + heroName + "!";
        intro.textContent = "We'd recognize that quirk anywhere, " + known[1] + "! U.A. already has your file:";
    } else {
        title.textContent = "Welcome to UA, " + heroName + "!";
        intro.textContent = "Congratulations, " + name + "! Your application has been accepted. Here is what we have on file:";
    }
    letter.appendChild(title);
    letter.appendChild(intro);

    const details = document.createElement("dl");
    const rows = [
        ["Name", name],
        ["Hero Name", heroName],
        ["Quirk", quirk],
        ["Course", course.value]
    ];
    if (reason !== "") rows.push(["Why a hero", reason]);

    rows.forEach(function (row) {
        const dt = document.createElement("dt");
        dt.textContent = row[0];
        const dd = document.createElement("dd");
        dd.textContent = row[1];
        details.appendChild(dt);
        details.appendChild(dd);
    });
    letter.appendChild(details);

    const motto = document.createElement("p");
    motto.className = "plus-ultra";
    motto.textContent = "Plus Ultra!";
    letter.appendChild(motto);

    result.className = "";
    result.replaceChildren(letter);
    result.scrollIntoView({ behavior: "smooth", block: "center" });
});

// "Start Over" button: clear errors, the counter, and the letter
form.addEventListener("reset", function () {
    form.querySelectorAll(".error").forEach(function (box) {
        showError(box.id, "");
    });
    whyCount.textContent = "0 / " + why.maxLength;
    result.className = "";
    result.textContent = "";
});
