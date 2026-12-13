
document.addEventListener("DOMContentLoaded", () => {
  // Connect each property card to its detail page and search metadata.
  document.querySelectorAll(".property-card").forEach((card) => {
    const id = card.dataset.propertyId;
    const property = window.BN_PROPERTIES && window.BN_PROPERTIES[id];
    if (property) {
      card.dataset.type = property.type;
      card.dataset.city = property.city;
      card.dataset.transaction = property.transaction;
      card.dataset.search = [property.title, property.cityLabel, property.description, property.type].join(" ").toLowerCase();
      card.setAttribute("tabindex", "0");
      card.setAttribute("role", "link");
      card.setAttribute("aria-label", "Shiko detajet: " + property.title);
      card.classList.add("clickable-property");
      card.addEventListener("click", (event) => {
        if (event.target.closest("button")) return;
        const imageArea = event.target.closest(".image-container");
        if (imageArea && imageArea.dataset.swiped === "true") {
          delete imageArea.dataset.swiped;
          event.preventDefault();
          return;
        }
        window.location.href = "prona.html?id=" + encodeURIComponent(id);
      });
      card.addEventListener("keydown", (event) => {
        if ((event.key === "Enter" || event.key === " ") && !event.target.closest("button")) {
          event.preventDefault();
          window.location.href = "prona.html?id=" + encodeURIComponent(id);
        }
      });
    }
  });

  // Photo carousel: arrows + horizontal swipe. Each card has its own index.
  document.querySelectorAll(".image-container").forEach((container) => {
    const images = Array.from(container.querySelectorAll(".photo-slider img"));
    const counter = container.querySelector(".image-count");
    const previous = container.querySelector(".prev-photo");
    const next = container.querySelector(".next-photo");
    if (!images.length) return;
    let current = Math.max(0, images.findIndex(img => img.classList.contains("active")));
    const show = (index) => {
      current = (index + images.length) % images.length;
      images.forEach((img, i) => img.classList.toggle("active", i === current));
      if (counter) counter.textContent = `${current + 1} / ${images.length}`;
    };
    previous?.addEventListener("click", e => { e.stopPropagation(); show(current - 1); });
    next?.addEventListener("click", e => { e.stopPropagation(); show(current + 1); });
    let startX = null;
    container.addEventListener("pointerdown", e => {
      if (e.target.closest("button")) return;
      startX = e.clientX;
    });
    container.addEventListener("pointerup", e => {
      if (startX === null) return;
      const delta = e.clientX - startX;
      if (Math.abs(delta) > 45) {
        show(current + (delta < 0 ? 1 : -1));
        container.dataset.swiped = "true";
        window.setTimeout(() => delete container.dataset.swiped, 500);
      }
      startX = null;
    });
    container.addEventListener("pointercancel", () => { startX = null; });
    show(current);
  });

  // Search form on homepage: carry selected filters to pronat.html.
  const homeForm = document.getElementById("property-filter");
  if (homeForm) {
    homeForm.addEventListener("submit", event => {
      event.preventDefault();
      const params = new URLSearchParams({
        search: document.getElementById("search")?.value.trim() || "",
        transaction: document.getElementById("transaction")?.value || "all",
        type: document.getElementById("property-type")?.value || "all",
        city: document.getElementById("city")?.value || "all"
      });
      window.location.href = "pronat.html?" + params.toString();
    });
  }

  // Filter page: combine all criteria, sort, and show an empty-state message.
  const listing = document.querySelector(".pronat-lista, .pronat-lista");
  const cards = Array.from(document.querySelectorAll(".pronat-lista .property-card, .pronat-lista .property-slider .property-card, .pronat-lista .property-card"));
  const resultsCount = document.getElementById("results-count");
  const noResults = document.getElementById("no-results");
  const searchInput = document.getElementById("filter-search");
  if (document.getElementById("filter-city")) {
    const params = new URLSearchParams(window.location.search);
    if (searchInput) searchInput.value = params.get("search") || "";
    const setSelect = (id, key) => {
      const el = document.getElementById(id), value = params.get(key);
      if (el && value && Array.from(el.options).some(o => o.value === value)) el.value = value;
    };
    setSelect("filter-city", "city");
    setSelect("filter-transaction", "transaction");
    setSelect("filter-type", "type");
    const applyFilters = () => {
      const q = (searchInput?.value || "").toLocaleLowerCase("sq").trim();
      const city = document.getElementById("filter-city").value;
      const country = document.getElementById("filter-country")?.value || "all";
      const transaction = document.getElementById("filter-transaction").value;
      const type = document.getElementById("filter-type").value;
      const sort = document.getElementById("filter-sort").value;
      const visible = cards.filter(card => {
        const p = window.BN_PROPERTIES?.[card.dataset.propertyId];
        if (!p) return true;
        const haystack = `${p.title} ${p.cityLabel} ${p.description} ${p.type}`.toLocaleLowerCase("sq");
        const match = (!q || haystack.includes(q)) &&
          (country === "all" || country === "kosove") &&
          (city === "all" || p.city === city) &&
          (transaction === "all" || p.transaction === transaction) &&
          (type === "all" || p.type === type);
        card.hidden = !match;
        return match;
      });
      const grid = document.querySelector(".pronat-lista .property-slider");
      if (grid && sort !== "default") {
        visible.sort((a,b) => {
          const pa=window.BN_PROPERTIES[a.dataset.propertyId].priceNum;
          const pb=window.BN_PROPERTIES[b.dataset.propertyId].priceNum;
          return sort === "low" ? pa-pb : pb-pa;
        }).forEach(card => grid.appendChild(card));
      }
      if (resultsCount) resultsCount.textContent = `${visible.length} prona u gjetën`;
      if (noResults) noResults.hidden = visible.length !== 0;
    };
    ["filter-search","filter-country","filter-city","filter-transaction","filter-type","filter-sort"].forEach(id => {
      document.getElementById(id)?.addEventListener(id === "filter-search" ? "input" : "change", applyFilters);
    });
    document.getElementById("reset-filters")?.addEventListener("click", () => {
      if (searchInput) searchInput.value = "";
      ["filter-country","filter-city","filter-transaction","filter-type","filter-sort"].forEach(id => {
        const el=document.getElementById(id); if(el) el.selectedIndex=0;
      });
      applyFilters();
    });
    applyFilters();
  }
});
