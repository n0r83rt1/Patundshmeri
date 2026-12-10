
const filterForm = document.getElementById("property-filter");

filterForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const search = document.getElementById("search").value.trim();
    const transaction = document.getElementById("transaction").value;
    const propertyType = document.getElementById("property-type").value;
    const city = document.getElementById("city").value;

    console.log("Kërkimi:");
    console.log("Adresa:", search);
    console.log("Transaksioni:", transaction);
    console.log("Lloji i pronës:", propertyType);
    console.log("Qyteti:", city);
});
