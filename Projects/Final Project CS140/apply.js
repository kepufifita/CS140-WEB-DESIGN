// AI disclosure: this form script was written with help from Claude (AI assistant),
// which provided the starter structure and guided me through filling it in.

// 1. Grab the form
const form = document.getElementById("uaForm");   // hint: the id on your <form>

// 2. Run a function when the form is submitted
form.addEventListener("submit", function (event) {
    event.preventDefault();   // stops the page from reloading

    // 3. Read the text fields (.value gives what the user typed)
    const name = document.getElementById("Name").value;
    const heroName = document.getElementById("heroName").value;
    const quirk = document.getElementById("quirk").value;

    // 4. Find the checked radio button
    const course = document.querySelector('input[name="choose_class"]:checked');

    // 5. Is the checkbox ticked? (.checked is true or false)
    const promise = document.getElementById("promise").checked;

    const result = document.getElementById("result");

    // 6. Check for missing answers
if (name === "" || heroName === "" || quirk === "" || course === null || promise === false) {        result.textContent = "Please fill out every field!";
        return;   // stop here
    }

    // 7. Success message
    result.textContent = "Welcome to UA, " + heroName + "! ";
});