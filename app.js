const templates = Array.from({ length: 18 }, (_, i) => ({
  id: i + 1,
  name: `Template ${i + 1}`,
  focus: ["Hero", "Beneficios", "Prueba social"][i % 3],
}));

const templateGrid = document.getElementById("templateGrid");
const resultCard = document.getElementById("resultCard");
let selectedTemplate = null;

templates.forEach((t) => {
  const card = document.createElement("button");
  card.className = "template";
  card.innerHTML = `<strong>${t.name}</strong><p>${t.focus}</p>`;
  card.addEventListener("click", () => {
    document.querySelectorAll(".template").forEach((el) => el.classList.remove("selected"));
    card.classList.add("selected");
    selectedTemplate = t;
  });
  templateGrid.appendChild(card);
});

document.querySelectorAll(".nav-item").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(btn.dataset.tab).classList.add("active");
  });
});

document.getElementById("generateBtn").addEventListener("click", () => {
  const product = document.getElementById("productName").value.trim();
  const angle = document.getElementById("angle").value.trim();
  const avatar = document.getElementById("avatar").value.trim();
  const problem = document.getElementById("problem").value.trim();

  if (!selectedTemplate || !product) {
    alert("Selecciona una plantilla y escribe el nombre del producto.");
    return;
  }

  resultCard.classList.remove("empty");
  resultCard.innerHTML = `
    <h4>${product} · ${selectedTemplate.name}</h4>
    <p><strong>Enfoque:</strong> ${selectedTemplate.focus}</p>
    <p><strong>Ángulo:</strong> ${angle || "No especificado"}</p>
    <p><strong>Público:</strong> ${avatar || "No especificado"}</p>
    <p><strong>Problema:</strong> ${problem || "No especificado"}</p>
    <hr />
    <p><em>Copy sugerido:</em> "${product} te ayuda a ${problem || "mejorar tu rendimiento"} con una fórmula diseñada para ${avatar || "tu público objetivo"}."</p>
  `;
});
