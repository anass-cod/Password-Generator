var inp = document.getElementById("inp");
var h2 = document.getElementById("password-result");
var cop = document.getElementById("cop")
var letres =
    "azertyuiopqsdfghjklmwxcvbn123456789@#AZERTYUIOPQSDFGHJKLMWXCVBN";

function GeneratorPassword() {

    let pas = "";
    let length = Number(inp.value);

    if (length >= 6) {

        for (let i = 0; i < length; i++) {
            let j = Math.floor(Math.random() * letres.length);
            pas += letres[j];
        }

        h2.innerHTML = pas;
        h2.classList.remove("error");
        cop.style.display = "block"
    }
    else {
        h2.innerHTML = "⚠ Password must be at least 6 characters";
        h2.classList.add("error");
        cop.style.display = "none"

    }
}
function copye() {
    navigator.clipboard.writeText(h2.innerHTML);
    h2.innerHTML = ""
}
function copiere() {
    navigator.clipboard.writeText(h2.innerHTML);
}