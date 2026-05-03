const categories = ["Hero", "Oferta", "Antes/Después", "Beneficios", "Tabla Comparativa", "Prueba de Autoridad", "Testimonios", "Modo de Uso", "Logística", "FAQs"];
const tabs = document.getElementById("tabs");
const gallery = document.getElementById("gallery");
const modal = document.getElementById("modal");
let active = "Hero";

function renderTabs() {
  tabs.innerHTML = "";
  categories.forEach((c) => {
    const b = document.createElement("button");
    b.className = `tab ${active === c ? "active" : ""}`;
    b.textContent = c;
    b.onclick = () => {
      active = c;
      renderTabs();
      renderGallery();
    };
    tabs.appendChild(b);
  });
}

function renderGallery() {
  gallery.innerHTML = "";
  for (let i = 1; i <= 60; i++) {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `<h4>${active} ${i}</h4><p>Template optimizado para ecommerce.</p>`;
    gallery.appendChild(card);
  }
}

document.getElementById("openModal").onclick = () => modal.classList.remove("hidden");
["closeModal", "cancel"].forEach((id) => {
  document.getElementById(id).onclick = () => modal.classList.add("hidden");
});
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.add("hidden");
});

renderTabs();
renderGallery();
