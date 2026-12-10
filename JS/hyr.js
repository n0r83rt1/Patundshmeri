
const form = document.getElementById("form-hyrja");

const email = document.getElementById("email");
const password = document.getElementById("fj");

const emailError = document.getElementById("email-error");
const passwordError = document.getElementById("password-error");

// Validimi i formularit
form.addEventListener("submit", function(event) {

    event.preventDefault();

    // Pastro mesazhet e vjetra
    emailError.textContent = "";
    passwordError.textContent = "";

    email.classList.remove("invalid", "valid");
    password.classList.remove("invalid", "valid");

    let isValid = true;

    const emailValue = email.value.trim();
    const passwordValue = password.value.trim();

    // Validimi i emailit
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (emailValue === "") {
        emailError.textContent = "Ju lutem shkruani email adresën!";
        email.classList.add("invalid");
        isValid = false;

    } else if (!emailRegex.test(emailValue)) {
        emailError.textContent = "Email adresa nuk është valide!";
        email.classList.add("invalid");
        isValid = false;

    } else {
        email.classList.add("valid");
    }

    // Validimi i fjalëkalimit
    if (passwordValue === "") {
        passwordError.textContent = "Ju lutem shkruani fjalëkalimin!";
        password.classList.add("invalid");
        isValid = false;

    } else if (passwordValue.length < 8) {
        passwordError.textContent =
            "Fjalëkalimi duhet të ketë së paku 8 karaktere!";
        password.classList.add("invalid");
        isValid = false;

    } else {
        password.classList.add("valid");
    }

    // Nëse të gjitha fushat janë valide
    if (isValid) {
        alert("Validimi u krye me sukses!");
    }

});
