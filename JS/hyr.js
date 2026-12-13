
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("form-hyrja");
  if (!form) return;
  const email = document.getElementById("email");
  const password = document.getElementById("fj");
  const emailError = document.getElementById("email-error");
  const passwordError = document.getElementById("password-error");
  const msg = document.getElementById("msg");
  form.addEventListener("submit", event => {
    event.preventDefault();
    emailError.textContent = ""; passwordError.textContent = "";
    msg.textContent = ""; msg.className = "msg";
    [email,password].forEach(el=>el.classList.remove("invalid","valid"));
    let valid = true;
    const emailValue=email.value.trim().toLowerCase(), passwordValue=password.value;
    const emailRegex=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailValue) { emailError.textContent="Ju lutem shkruani email adresën!"; email.classList.add("invalid"); valid=false; }
    else if (!emailRegex.test(emailValue)) { emailError.textContent="Email adresa nuk është valide!"; email.classList.add("invalid"); valid=false; }
    else email.classList.add("valid");
    if (!passwordValue) { passwordError.textContent="Ju lutem shkruani fjalëkalimin!"; password.classList.add("invalid"); valid=false; }
    else if (passwordValue.length<8) { passwordError.textContent="Fjalëkalimi duhet të ketë së paku 8 karaktere!"; password.classList.add("invalid"); valid=false; }
    else password.classList.add("valid");
    if (!valid) return;
    const users=JSON.parse(localStorage.getItem("bnUsers")||"[]");
    const user=users.find(u=>u.email===emailValue && u.password===passwordValue);
    if (!user) {
      msg.textContent="Email ose fjalëkalim i pasaktë. Nëse nuk ke llogari, regjistrohu fillimisht.";
      msg.className="msg bad";
      return;
    }
    msg.textContent=`Mirë se u ktheve, ${user.name}! Hyrja u krye me sukses.`;
    msg.className="msg ok";
    form.reset();
    [email,password].forEach(el=>el.classList.remove("valid"));
  });
});
