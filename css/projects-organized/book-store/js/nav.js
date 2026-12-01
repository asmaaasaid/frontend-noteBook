// Mobile navbar: toggle the menu open / closed
const toggle = document.querySelector(".nav-toggle");
const nav = toggle.closest("nav, .navbar");

toggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("nav-open");
  toggle.setAttribute("aria-expanded", isOpen);
  // swap the icon: bars <-> xmark
  toggle.querySelector("i").className = isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars";
});
