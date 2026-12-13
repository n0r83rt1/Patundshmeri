
document.addEventListener("DOMContentLoaded", () => {
  const root = document.getElementById("property-details");
  const id = new URLSearchParams(location.search).get("id");
  const p = window.BN_PROPERTIES?.[id];
  if (!p) {
    root.innerHTML = `<h1>Prona nuk u gjet</h1><p>Kjo pronë nuk ekziston ose lidhja nuk është valide.</p><a href="pronat.html">Kthehu te lista e pronave</a>`;
    return;
  }
  root.innerHTML = `
    <div class="details-gallery">
      <img class="details-main-image" id="main-property-image" src="${p.images[0]}" alt="${p.title}">
      <div class="details-thumbs">
        ${p.images.slice(1,3).map((src,i)=>`<img src="${src}" alt="${p.title} - foto ${i+2}" data-image="${src}">`).join("")}
      </div>
    </div>
    <div class="details-content">
      <div>
        <span class="details-badge">${p.status}</span>
        <h1>${p.title}</h1>
        <p class="details-location">📍 ${p.cityLabel}, Kosovë</p>
      </div>
      <div class="details-price">${p.price}</div>
    </div>
    <p class="details-description">${p.description}</p>
    <div class="details-features">${p.features.map(item=>`<span>${item}</span>`).join("")}</div>
    <p><strong>Lloji i pronës:</strong> ${({banesa:"Banesë",shtepi:"Shtëpi",lokale:"Lokal",toke:"Tokë"})[p.type]}</p>
    <p><strong>Shpallja:</strong> ${p.transaction==="qira"?"Me qira":"Në shitje"}</p>
    <a class="details-contact" href="hyr.html">Kontakto për këtë pronë</a>
  `;
  root.querySelectorAll(".details-thumbs img").forEach(img => img.addEventListener("click",()=>{
    document.getElementById("main-property-image").src=img.dataset.image;
  }));
});
