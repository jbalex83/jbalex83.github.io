// Menu mobile
const btn = document.querySelector(".menu-btn");
const menu = document.querySelector(".nav ul");

if (btn && menu) {
  btn.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(open));
  });
}

// Année dynamique dans le pied de page
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

// Formulaire de contact : ouvre le client mail de l'utilisateur
const form = document.getElementById("contact-form");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const subject = encodeURIComponent("Message depuis le site – " + data.get("nom"));
    const body = encodeURIComponent(
      data.get("message") + "\n\n— " + data.get("nom") + " (" + data.get("email") + ")"
    );
    // TODO : remplacez par votre adresse e-mail
    window.location.href = "mailto:votre.email@exemple.fr?subject=" + subject + "&body=" + body;
  });
}
