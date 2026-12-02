// AlgoCraft — site de présentation : comportements
(function () {
  "use strict";
  const config = window.ALGOCRAFT_CONFIG || {};
  const I18N = window.I18N || { langue: "fr", t: k => k, surChangement() {} };
  const t = k => I18N.t(k);
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const echapper = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const reduireAnimations = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ── En-tête : fond au défilement, menu sur petit écran ──────────
  const entete = $("#entete");
  const majEntete = () => entete.classList.toggle("defile", window.scrollY > 24);
  majEntete();
  window.addEventListener("scroll", majEntete, { passive: true });

  const menu = $("#menu"), boutonMenu = $("#boutonMenu");
  boutonMenu.addEventListener("click", () => {
    const ouvert = menu.classList.toggle("ouvert");
    boutonMenu.setAttribute("aria-expanded", String(ouvert));
  });
  $$("#menu a").forEach(a => a.addEventListener("click", () => { menu.classList.remove("ouvert"); boutonMenu.setAttribute("aria-expanded", "false"); }));

  // Lien du menu de la section visible
  const liensMenu = $$('#menu a[href^="#"]');
  if ("IntersectionObserver" in window) {
    const obsSections = new IntersectionObserver(entrees => entrees.forEach(e => {
      if (e.isIntersecting) liensMenu.forEach(a => a.setAttribute("aria-current", String(a.getAttribute("href") === "#" + e.target.id)));
    }), { rootMargin: "-45% 0px -50% 0px" });
    liensMenu.forEach(a => { const s = document.querySelector(a.getAttribute("href")); if (s) obsSections.observe(s); });

    // Apparitions au défilement
    const obsApparition = new IntersectionObserver(entrees => entrees.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("visible"); obsApparition.unobserve(e.target); }
    }), { rootMargin: "0px 0px -8% 0px", threshold: .08 });
    $$(".apparait").forEach(el => obsApparition.observe(el));
  } else {
    $$(".apparait").forEach(el => el.classList.add("visible"));
  }

  // ── Coloration (mots-clés, types, chaînes, nombres, commentaires) ─
  const MOTS_ALGO = new Set(("algorithme algorithm variables variable constantes constants debut début begin fin end si if alors then sinon else sinonsi elseif finsi endif " +
    "pour for allant de from à a to pas step faire do finpour endfor tantque while fintantque endwhile repeter répéter repeat jusqu jusqua jusquà until fois times finrepeter endrepeat " +
    "fonction function finfonction endfunction procedure procédure finprocedure endprocedure retourne retourner return debutfonction chaque each dans in " +
    "ecrire écrire afficher print lire read structure finstructure struct endstruct et ou non and or not div mod var vrai faux true false tableau array of e s importer import").split(" "));
  const TYPES = new Set("entier reel réel chaine chaîne booleen booléen caractere integer real string boolean char int float double void bool long liste pile file list stack queue".split(" "));
  const MOTS_CODE = new Set(("def return if elif else for while in range print input import from class public private static new int float double " +
    "void bool boolean string String char long return break continue do switch case try catch finally throws using namespace include " +
    "const let var function true false True False None null new this and or not").split(" "));

  function colorer(code, algo) {
    const motif = /(\/\/.*$|#.*$|\/\*[\s\S]*?\*\/|"""[\s\S]*?""")|("(?:[^"\\]|\\.)*"|'(?:[^'\\\n]|\\.)*')|(\b\d+(?:\.\d+)?\b)|([A-Za-zÀ-ÿ_][\wÀ-ÿ']*)(\s*\()?|([\s\S])/gm;
    let html = "", m;
    while ((m = motif.exec(code)) !== null) {
      if (m[1] !== undefined) {
        if (m[1].startsWith("#") && algo) { html += echapper(m[1]); continue; }
        html += `<span class="c">${echapper(m[1])}</span>`;
      } else if (m[2] !== undefined) {
        // Apostrophe dans du pseudo-code (Jusqu'à) : pas une chaîne
        if (algo && m[2].startsWith("'")) { html += echapper(m[2][0]); motif.lastIndex -= m[2].length - 1; continue; }
        html += `<span class="s">${echapper(m[2])}</span>`;
      } else if (m[3] !== undefined) html += `<span class="n">${m[3]}</span>`;
      else if (m[4] !== undefined) {
        const mot = m[4], bas = mot.toLowerCase().replace(/'/g, "");
        let cls = null;
        if (algo ? MOTS_ALGO.has(bas) : MOTS_CODE.has(mot)) cls = "k";
        else if (TYPES.has(algo ? bas : mot)) cls = "t";
        html += cls ? `<span class="${cls}">${echapper(mot)}</span>` : echapper(mot);
        if (m[5]) html += echapper(m[5]);
      } else html += echapper(m[6]);
    }
    return html;
  }

  // Listing numéroté : une ligne = un <span class="l">
  function listing(code, algo, max) {
    let lignes = code.replace(/\s+$/, "").split("\n");
    if (max) lignes = lignes.slice(0, max);
    return lignes.map(l => `<span class="l">${colorer(l, algo) || " "}</span>`).join("");
  }

  // ── Version anglaise des exemples : commentaires et textes traduits ─
  const exemples = window.EXEMPLES || [];
  const EXEN = window.EXEMPLES_EN || { TITRES: [], COMMENTAIRES: [], TEXTES: [], SORTIES: [] };
  const COMMENTAIRES = [...EXEN.COMMENTAIRES].sort((a, b) => b[0].length - a[0].length);

  function remplacer(texte, paires) {
    for (const [fr, en] of paires || []) texte = fr instanceof RegExp ? texte.replace(fr, en) : texte.split(fr).join(en);
    return texte;
  }
  // Commentaires : seulement la partie après // ou # (le code n'est jamais touché)
  function traduireCommentaires(code) {
    return code.split("\n").map(ligne => {
      const m = ligne.match(/^(.*?)(\/\/|#(?!include)|""")(.*)$/);
      if (!m || /^\s*#\s*include/.test(ligne)) return ligne;
      let com = m[3]
        .replace(/Traduit depuis l'algorithme « (.+?) » par AlgoCraft/, "Translated from the algorithm “$1” by AlgoCraft")
        .replace(/^(\s*)Variables\s*$/, "$1Variables");
      com = remplacer(com, COMMENTAIRES);
      return m[1] + m[2] + com;
    }).join("\n");
  }
  function codeExemple(ex, i, vue) {
    const en = langueCode === "en";
    let code = vue === "algo-source" ? (en ? ex.anglais : ex.code) : ex[vue];
    if (!en) return code;
    return traduireCommentaires(remplacer(code, EXEN.TEXTES[i]));
  }
  function sortieExemple(ex, i) {
    return langueCode === "en" ? remplacer(ex.sortie, EXEN.SORTIES[i]) : ex.sortie;
  }
  const titreExemple = (ex, i) => (I18N.langue === "en" && EXEN.TITRES[i]) || ex.titre;

  // ── Accueil : machine à écrire sur le premier exemple (Moyenne) ─
  let minuterieFrappe = null;
  function afficherAccueil() {
    if (!exemples.length) return;
    const ex = exemples[0];
    const code = codeExemple(ex, 0, "algo-source").replace(/\s+$/, "").split("\n").slice(0, 16).join("\n");
    const sortie = (ex.entrees ? `<span class="c">${echapper(t("ex.saisiesConsole") + ex.entrees)}</span>\n` : "") + echapper(sortieExemple(ex, 0).trimEnd());
    const zone = $("#codeAccueil"), console_ = $("#sortieAccueil");
    clearTimeout(minuterieFrappe);
    if (reduireAnimations) { zone.innerHTML = listing(code, true); console_.innerHTML = sortie; return; }
    console_.innerHTML = "";
    let n = 0;
    const etape = () => {
      n = Math.min(code.length, n + 3 + Math.floor(Math.random() * 4));
      zone.innerHTML = listing(code.slice(0, n), true).replace(/<\/span>$/, '<span class="curseur"></span></span>');
      if (n < code.length) minuterieFrappe = setTimeout(etape, 18);
      else { zone.innerHTML = listing(code, true); minuterieFrappe = setTimeout(() => { console_.innerHTML = sortie; }, 350); }
    };
    etape();
  }

  // ── Exemples ────────────────────────────────────────────
  let courant = 0, vue = "sortie", langueCode = I18N.langue;
  const liste = $("#exListe");
  exemples.forEach((ex, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("role", "tab");
    b.id = "exemple-" + i;
    b.setAttribute("aria-controls", "exCode");
    b.addEventListener("click", () => { courant = i; afficherExemple(); });
    liste.appendChild(b);
  });

  function afficherExemple() {
    const ex = exemples[courant];
    if (!ex) return;
    $$("#exListe button").forEach((b, i) => {
      b.textContent = titreExemple(exemples[i], i);
      b.setAttribute("aria-selected", String(i === courant));
      b.tabIndex = i === courant ? 0 : -1;
    });
    const code = codeExemple(ex, courant, "algo-source");
    $("#exCode").innerHTML = listing(code, true);
    const nom = (code.match(/^\s*(Algorithme|Algorithm)\s+(\S+)/m) || [])[2] || ex.titre;
    $("#exNom").textContent = nom + ".agc";
    $("#exEntrees").textContent = ex.entrees ? t("ex.saisies") + ex.entrees : t("ex.aucuneSaisie");
    // L'algorigramme n'existe que pour les exemples exportés depuis l'application
    const ongletAlgo = $('.ex-onglets button[data-vue="algo"]');
    ongletAlgo.hidden = !ex.svg;
    if (vue === "algo" && !ex.svg) vue = "sortie";
    $$(".ex-onglets button").forEach(b => {
      const actif = b.dataset.vue === vue;
      b.setAttribute("aria-selected", String(actif));
      b.tabIndex = actif ? 0 : -1;
    });
    const zone = $("#exVue");
    zone.setAttribute("aria-labelledby", $(`.ex-onglets button[data-vue="${vue}"]`).id);
    if (vue === "sortie") zone.innerHTML = `<pre class="console-sortie">${echapper(sortieExemple(ex, courant).trimEnd())}</pre>`;
    else if (vue === "algo") zone.innerHTML = `<div class="algo">${ex.svg}</div>`;
    else zone.innerHTML = `<pre class="listing">${listing(codeExemple(ex, courant, vue), false)}</pre>`;
    $$(".bascule button").forEach(x => x.setAttribute("aria-pressed", String(x.dataset.langue === langueCode)));
  }
  $$(".ex-onglets button").forEach(b => b.addEventListener("click", () => { vue = b.dataset.vue; afficherExemple(); }));

  // Onglets au clavier (flèches, Début, Fin), motif « tabs » de l'ARIA APG
  function clavierOnglets(conteneur) {
    if (!conteneur) return;
    conteneur.addEventListener("keydown", e => {
      const onglets = $$('[role="tab"]', conteneur).filter(b => !b.hidden);
      const i = onglets.indexOf(document.activeElement);
      if (i < 0) return;
      let j = null;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") j = (i + 1) % onglets.length;
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") j = (i - 1 + onglets.length) % onglets.length;
      else if (e.key === "Home") j = 0;
      else if (e.key === "End") j = onglets.length - 1;
      if (j === null) return;
      e.preventDefault();
      onglets[j].click();
      onglets[j].focus();
    });
  }
  clavierOnglets($("#exListe"));
  clavierOnglets($(".ex-onglets"));
  clavierOnglets($(".plateformes"));
  $$(".bascule button").forEach(b => b.addEventListener("click", () => { langueCode = b.dataset.langue; afficherExemple(); }));

  const boutonCopier = $("#exCopier");
  boutonCopier.addEventListener("click", async () => {
    const ex = exemples[courant];
    if (!ex) return;
    const texte = vue === "python" || vue === "java" ? codeExemple(ex, courant, vue) : codeExemple(ex, courant, "algo-source");
    try { await navigator.clipboard.writeText(texte); boutonCopier.textContent = t("ex.copie"); }
    catch (e) { boutonCopier.textContent = t("ex.copieImpossible"); }
    setTimeout(() => (boutonCopier.textContent = t("ex.copier")), 1800);
  });

  // ── Téléchargement : onglets Windows / macOS / VS Code ──
  function choisirOs(os) {
    $$(".plateformes button").forEach(b => {
      const actif = b.dataset.os === os;
      b.setAttribute("aria-selected", String(actif));
      b.tabIndex = actif ? 0 : -1;
      const p = document.getElementById(b.getAttribute("aria-controls"));
      p.hidden = !actif;
      if (actif) $$(".apparait", p).forEach(el => el.classList.add("visible"));
    });
  }
  $$(".plateformes button").forEach(b => b.addEventListener("click", () => choisirOs(b.dataset.os)));
  // Le visiteur sur Mac voit d'abord l'onglet macOS
  const surMac = /Mac|iPhone|iPad/.test((navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || navigator.userAgent);
  choisirOs(surMac ? "mac" : "windows");
  if (config.LIEN_TELECHARGEMENT) $("#lienTelechargement").href = config.LIEN_TELECHARGEMENT;
  if (config.LIEN_MAC_ARM) $("#lienMacArm").href = config.LIEN_MAC_ARM;
  if (config.LIEN_MAC_INTEL) $("#lienMacIntel").href = config.LIEN_MAC_INTEL;

  // ── Photos de l'équipe : affichées dès que le fichier existe ─
  $$("img[data-photo]").forEach(img => {
    const conteneur = img.closest(".photo, .photo-groupe");
    const ok = () => { conteneur.classList.add("avec-photo"); const vide = $(".photo-vide", conteneur); if (vide) vide.remove(); };
    const absente = () => { img.remove(); const leg = conteneur.querySelector("figcaption"); if (leg && conteneur.classList.contains("photo-groupe")) leg.hidden = true; };
    if (img.complete && img.naturalWidth) ok();
    else if (img.complete) absente();
    else { img.addEventListener("load", ok); img.addEventListener("error", absente); }
  });

  // ── Formulaire de contact → WhatsApp ────────────────────
  const form = $("#formContact"), statut = $("#statutContact"), texteEnvoyer = $("#texteEnvoyer");
  const numeroWhatsApp = String(config.WHATSAPP_NUMERO || "").replace(/\D/g, "").replace(/^00/, "");
  function afficherStatut(texte, genre) { statut.textContent = texte; statut.className = "statut " + (genre || ""); }
  const majBoutonEnvoyer = () => { texteEnvoyer.textContent = t(numeroWhatsApp ? "form.envoyerWa" : "form.envoyer"); };

  form.addEventListener("submit", e => {
    e.preventDefault();
    const donnees = Object.fromEntries(new FormData(form));
    if (donnees._gotcha) return;   // robot
    let valide = true;
    for (const champ of ["nom", "email", "message"]) {
      const el = form.elements[champ];
      const v = el.value.trim();
      const ok = champ === "email" ? (v === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) : v.length > 1;
      el.classList.toggle("invalide", !ok);
      el.setAttribute("aria-invalid", String(!ok));
      valide = valide && ok;
    }
    if (!valide) { afficherStatut(t("form.verifier"), "erreur"); return; }

    const nom = donnees.nom.trim(), email = (donnees.email || "").trim();
    const sujet = form.elements.sujet.selectedOptions[0].textContent.trim();

    if (numeroWhatsApp) {
      const texte = `*AlgoCraft — ${sujet}*\n${t("form.de")} : ${nom}` + (email ? ` (${email})` : "") + `\n\n` + donnees.message.trim();
      const lien = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(texte)}`;
      // Ouvert pendant le clic (sinon bloqué) ; sur mobile, l'application WhatsApp prend le relais
      const fenetre = window.open(lien, "_blank", "noopener");
      if (!fenetre) window.location.href = lien;
      afficherStatut(t("form.waOk"), "ok");
      form.reset();
      return;
    }
    if (config.CONTACT_EMAIL) {
      const corps = `${donnees.message}\n\n— ${nom}` + (email ? ` (${email})` : "");
      window.location.href = `mailto:${config.CONTACT_EMAIL}?subject=${encodeURIComponent(`[AlgoCraft] ${sujet} — ${nom}`)}&body=${encodeURIComponent(corps)}`;
      afficherStatut(t("form.mailOk") + "(" + config.CONTACT_EMAIL + ").", "ok");
    } else {
      afficherStatut(t("form.nonRelie"), "erreur");
    }
  });

  // ── Changement de langue du site ────────────────────────
  function majLangue(l) {
    langueCode = l;   // le code des exemples suit la langue du site (modifiable ensuite avec FR / EN)
    afficherAccueil();
    afficherExemple();
    majBoutonEnvoyer();
    boutonCopier.textContent = t("ex.copier");
    statut.textContent = "";
  }
  I18N.surChangement(majLangue);
  majLangue(I18N.langue);

  $("#annee").textContent = new Date().getFullYear();
})();
