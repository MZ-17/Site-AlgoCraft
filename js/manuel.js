// AlgoCraft — manuel d'utilisation : sommaire actif, recherche, progression, retour en haut.
// Partagé par manuel.html (français) et manual.html (anglais) ; livré aussi avec l'application.
(function () {
  "use strict";
  const anglais = document.documentElement.lang === "en";
  const liens = [...document.querySelectorAll("#sommaire a")];
  const cibles = liens.map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);

  // Section visible mise en évidence dans le sommaire
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(entrees => entrees.forEach(e => {
      if (!e.isIntersecting) return;
      liens.forEach(a => {
        const actif = a.getAttribute("href") === "#" + e.target.id;
        a.classList.toggle("actif", actif);
        if (actif && window.innerWidth > 960) a.scrollIntoView({ block: "nearest" });
      });
    }), { rootMargin: "-10% 0px -80% 0px" });
    cibles.forEach(c => obs.observe(c));
  }

  // Recherche : masque les sections qui ne contiennent pas le texte (accents et majuscules ignorés)
  const sansAccents = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const filtre = document.getElementById("filtre");
  const vide = document.createElement("p");
  vide.className = "aucun-resultat cache";
  vide.textContent = anglais ? "No section contains this text." : "Aucune section ne contient ce texte.";
  document.querySelector("main header.titre").after(vide);
  filtre.addEventListener("input", () => {
    const q = sansAccents(filtre.value.trim());
    let visibles = 0;
    document.querySelectorAll("main section").forEach(s => {
      const masque = q.length > 1 && !sansAccents(s.textContent).includes(q);
      s.classList.toggle("cache", masque);
      if (!masque) visibles++;
    });
    vide.classList.toggle("cache", visibles > 0);
  });

  // Sommaire repliable sur petit écran
  const nav = document.querySelector("nav.sommaire"), bouton = document.querySelector(".bouton-sommaire");
  if (bouton) {
    bouton.addEventListener("click", () => {
      const ouvert = nav.classList.toggle("ouvert");
      bouton.setAttribute("aria-expanded", String(ouvert));
    });
    liens.forEach(a => a.addEventListener("click", () => { nav.classList.remove("ouvert"); bouton.setAttribute("aria-expanded", "false"); }));
  }

  // Barre de progression et bouton « haut de page »
  const barre = document.querySelector(".progression span"), haut = document.querySelector(".haut");
  const maj = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    if (barre) barre.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + "%";
    if (haut) haut.classList.toggle("visible", scrollY > 600);
  };
  addEventListener("scroll", maj, { passive: true });
  maj();

  // Garde le choix de langue pour la page d'accueil du site
  document.querySelectorAll(".langue a[hreflang]").forEach(a => a.addEventListener("click", () => {
    try { localStorage.setItem("algocraft-langue", a.getAttribute("hreflang")); } catch (e) { /* stockage indisponible */ }
  }));
  try { localStorage.setItem("algocraft-langue", anglais ? "en" : "fr"); } catch (e) { /* stockage indisponible */ }
})();
