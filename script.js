const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

function setMenu(open) {
  nav.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.textContent = open ? "Tutup" : "Menu";
  menuButton.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
}

menuButton.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
document.querySelectorAll(".nav a").forEach((link) => link.addEventListener("click", () => setMenu(false)));

// Fabric picker in the hero
const heroFabric = document.getElementById("heroFabric");
const fabricName = document.getElementById("fabricName");
const chips = document.querySelectorAll(".chip");
const fabricClasses = [...chips].map((c) => c.dataset.class);

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    heroFabric.classList.remove(...fabricClasses);
    heroFabric.classList.add(chip.dataset.class);
    fabricName.textContent = chip.dataset.name;
    chips.forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
