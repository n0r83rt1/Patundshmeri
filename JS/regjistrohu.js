
document.addEventListener("DOMContentLoaded", () => {
  const form=document.getElementById("form-regjistrimi");
  if(!form) return;
  const name=document.getElementById("emri"), email=document.getElementById("email");
  const password=document.getElementById("fj"), confirm=document.getElementById("fj2");
  const msg=document.getElementById("msg");
  const fields=[name,email,password,confirm];
  form.addEventListener("submit",event=>{
    event.preventDefault();
    fields.forEach(el=>el.classList.remove("invalid","valid"));
    msg.textContent="";msg.className="msg";
    let valid=true;
    const errors={};
    if(name.value.trim().length<3) errors.emri="Shkruani emrin dhe mbiemrin (së paku 3 karaktere).";
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) errors.email="Shkruani një email adresë valide.";
    if(password.value.length<8) errors.fj="Fjalëkalimi duhet të ketë së paku 8 karaktere.";
    if(password.value!==confirm.value) errors.fj2="Fjalëkalimet nuk përputhen.";
    fields.forEach(el=>{
      if(errors[el.id]){el.classList.add("invalid");valid=false;}
      else el.classList.add("valid");
    });
    if(!valid){msg.textContent=Object.values(errors).join(" ");msg.className="msg bad";return;}
    const users=JSON.parse(localStorage.getItem("bnUsers")||"[]");
    const normalized=email.value.trim().toLowerCase();
    if(users.some(u=>u.email===normalized)){
      msg.textContent="Ky email është regjistruar tashmë. Ju lutem hyni në llogari.";
      msg.className="msg bad";return;
    }
    users.push({name:name.value.trim(),email:normalized,password:password.value});
    localStorage.setItem("bnUsers",JSON.stringify(users));
    msg.textContent="Regjistrimi u krye me sukses! Tani mund të hyni në llogarinë tuaj.";
    msg.className="msg ok";
    form.reset();fields.forEach(el=>el.classList.remove("valid"));
  });
});
