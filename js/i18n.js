// ═══════════════════════════════════════════════════════════════════════
//  AlgoCraft — bilinguisme du site (français / anglais)
//
//  Le HTML est écrit en français. Chaque texte traduisible porte data-i18n="clé"
//  (contenu) ou data-i18n-attr="attribut:clé;attribut:clé" (attributs).
//  Au chargement, le texte français est mémorisé ; EN ci-dessous donne l'anglais.
//  Langue choisie : ?lang=en|fr, sinon le dernier choix (localStorage), sinon la
//  langue du navigateur. Le manuel a sa propre page anglaise : manual.html.
// ═══════════════════════════════════════════════════════════════════════
(function () {
  "use strict";

  const EN = {
    "meta.title": "AlgoCraft 5.0 — pseudocode algorithm editor, step by step and translation",
    "meta.desc": "AlgoCraft: write your algorithms in French or English pseudocode, follow them step by step (memory, pass by value, recursion), practise with auto-graded exercises and translate them into Python, C, C++, C#, Java or JavaScript. Free, for Windows and macOS.",

    "nav.evitement": "Skip to content",
    "nav.aria": "Main navigation",
    "nav.fonctionnalites": "Features",
    "nav.nouveautes": "What's new",
    "nav.exemples": "Examples",
    "nav.manuel": "Manual",
    "nav.equipe": "Team",
    "nav.contact": "Contact",
    "nav.telecharger": "Download",
    "nav.menu": "Menu",

    "accueil.pastille": "Windows 10 and 11 · macOS 11 and later · free",
    "accueil.titre": "Learn algorithms <em>by writing them</em> the way you do in class.",
    "accueil.chapo": "AlgoCraft runs your pseudocode step by step, shows the memory of every call, draws it as a flowchart and translates it into Python, C, C++, C#, Java or JavaScript.",
    "accueil.telecharger": "Download AlgoCraft",
    "accueil.exemples": "See examples",
    "accueil.c1": "target languages",
    "accueil.c2": "offline",
    "accueil.c3": "systems",
    "accueil.c4": "languages",
    "accueil.b1": "Translated into 6 languages",
    "accueil.b2": "Live memory view",
    "accueil.b2s": "by value · by reference",
    "accueil.fenetre": "Excerpt: the Average algorithm and its output",
    "accueil.console": "Console",

    "bandeau.algo": "Flowchart",
    "bandeau.pas": "Step by step",
    "bandeau.memoire": "Memory",
    "bandeau.exos": "Graded exercises",

    "fonc.surtitre": "Features",
    "fonc.titre": "Everything you need to <em class=\"accent\">write, understand</em> and share an algorithm.",
    "fonc.trad.t": "Translation into six languages",
    "fonc.trad.p": "Your pseudocode becomes a real program, updated as you type and ready to compile. Every translation is checked by tests that compile and run it.",
    "fonc.pas.t": "Teaching-oriented stepping",
    "fonc.pas.p": "Move forward line by line… or go back. Memory, arrays and the tree of recursive calls.",
    "fonc.err.t": "Errors explained",
    "fonc.err.p": "Underlined as you type, at the exact line and column, with advice and a one-click fix.",
    "fonc.err.msg": "Did you mean “Ecrire”? [Ctrl+. : fix]",
    "fonc.edit.t": "A VS Code-style editor",
    "fonc.edit.p": "Highlighting, folding, minimap, regex search, rename (F2), go to definition (F12), command palette.",
    "fonc.auto.t": "Smart autocompletion",
    "fonc.auto.p": "Closes the open block, suggests your variables and functions with their signature, and snippets whose fields you fill with Tab.",
    "fonc.algo.t": "Flowchart",
    "fonc.algo.p": "The standard flowchart of the algorithm, one diagram per function, PNG and SVG export.",
    "fonc.exec.t": "Instant execution",
    "fonc.exec.p": "F5: input in the console, type checking, breakpoints, final value of every variable.",
    "fonc.part.t": "Sharing and export",
    "fonc.part.p": "WhatsApp, Telegram, Gmail or e-mail; PDF, HTML or LaTeX export for your reports.",

    "nouv.surtitre": "New in version 5",
    "nouv.titre": "See what happens in memory, <em class=\"accent\">at last.</em>",
    "nouv.note": "Designed with teachers: every new feature helps understand a point of the algorithms course.",
    "nouv.1.t": "Pass by value or by reference",
    "nouv.1.p": "The <strong>Memory</strong> tab shows one frame per call. A by-value parameter is labelled “copy”; an <code>E/S</code> (in/out) parameter points to the caller's variable.",
    "nouv.2.t": "Step back",
    "nouv.2.p": "<kbd>Shift</kbd>+<kbd>F10</kbd> returns to the previous step: AlgoCraft replays the algorithm with the same inputs and the same random numbers.",
    "nouv.3.t": "Recursion made visible",
    "nouv.3.p": "The call tree shows each call with its arguments and result: <code>Fact(3) → 6</code>, then <code>Fact(2) → 2</code>…",
    "nouv.4.t": "Animated arrays",
    "nouv.4.p": "During a sort, the cell being read lights up in blue, the cell being written in orange: you can watch the bubbles rise.",
    "nouv.5.t": "Lists, stacks and queues",
    "nouv.5.p": "<code>list of integer</code>, <code>stack of string</code>, <code>queue of Client</code>: structures that grow, with <code>Push</code>, <code>Dequeue</code>, <code>Insert</code>…",
    "nouv.6.t": "Text files and Import",
    "nouv.6.p": "Read and write <code>.txt</code> or <code>.csv</code> files, and reuse your functions with <code>Import \"tools.agc\"</code>.",
    "nouv.7.t": "Auto-graded exercises",
    "nouv.7.p": "Visible and hidden tests, progressive hints, a mark out of 20 and a PDF report to hand in to the teacher.",
    "nouv.8.t": "macOS version",
    "nouv.8.p": "The same language, the same messages and the same translations on Apple Silicon and Intel Macs.",
    "nouv.9.t": "Your files have their own icon",
    "nouv.9.p": "Algorithms and exercises are recognisable at a glance, in Windows Explorer and in VS Code.",
    "nouv.9.aria": "Examples of AlgoCraft files",

    "etapes.surtitre": "From problem statement to program",
    "etapes.titre": "Three moves, <em class=\"accent\">one method.</em>",
    "etapes.1.t": "Write",
    "etapes.1.p": "In pseudocode, as on the board, in French or English. The editor completes blocks and flags errors as you type.",
    "etapes.2.t": "Understand",
    "etapes.2.p": "Run, step through, watch the memory, the flowchart and how your arrays change.",
    "etapes.3.t": "Move to code",
    "etapes.3.p": "Compare with the translation in Python, Java or C, then share it with your class.",

    "ex.surtitre": "Examples",
    "ex.titre": "Real algorithms, <em class=\"accent\">run and translated</em> by AlgoCraft.",
    "ex.note": "Every result was produced by the application itself: console, translations and flowchart. In English, keywords, comments and messages are all in English.",
    "ex.choisir": "Choose an example",
    "ex.langueCode": "Code language",
    "ex.codeAria": "Example code",
    "ex.resultat": "Result",
    "ex.console": "Console",
    "ex.algo": "Flowchart",
    "ex.copier": "Copy the code",
    "ex.copie": "Copied",
    "ex.copieImpossible": "Copy failed",
    "ex.saisies": "Inputs used: ",
    "ex.aucuneSaisie": "No input",
    "ex.saisiesConsole": "Inputs: ",

    "tel.surtitre": "Download",
    "tel.titre": "Install AlgoCraft <em class=\"accent\">in a minute.</em>",
    "tel.chapo": "Free, no account, no Internet connection. Choose your system.",
    "tel.systeme": "System",
    "tel.vscode": "VS Code extension",
    "tel.win.t": "AlgoCraft for Windows",
    "tel.win.n": "Self-contained installer: .NET 8 is included. The most complete version (stepping with memory, exercises, flowchart).",
    "tel.win.b": "Download the installer (.exe, 57 MB)",
    "tel.win.c1": "Windows 10 or 11, 64-bit",
    "tel.win.c2": "About 200 MB of disk space, 1280 × 720 screen or larger",
    "tel.win.c3": "SQL Server LocalDB: optional (saved suggestions)",
    "tel.win.c4": "No Internet connection required",
    "tel.win.e1.t": "Download the installer",
    "tel.win.e1.p": "The <code>Setup_AlgoCraft.exe</code> file lands in your Downloads folder.",
    "tel.win.e2.t": "Run it",
    "tel.win.e2.p": "Double-click it, choose the language and folder, then tick the desktop shortcut and the <code>.agc</code> file association if you wish.",
    "tel.win.e3.t": "Open AlgoCraft",
    "tel.win.e3.p": "From the Start menu or the desktop. The welcome page offers an example: press <kbd>F5</kbd> to run it.",
    "tel.win.e4.t": "Read the manual",
    "tel.win.e4.p": "<kbd>F1</kbd> opens the full manual, shipped with the application and available offline.",
    "tel.win.e5.t": "“Windows protected your PC” message?",
    "tel.win.e5.p": "The application is not signed by a paid publisher certificate. Click <strong>More info</strong>, then <strong>Run anyway</strong>.",
    "tel.mac.t": "AlgoCraft for macOS",
    "tel.mac.n": "Editor, live checking, execution, console, Graphics tab, translation into 6 languages, examples and templates. The same core as the Windows version.",
    "tel.mac.b1": "Apple Silicon (M1, M2, M3…)",
    "tel.mac.b2": "Intel Mac",
    "tel.mac.c1": "macOS 11 Big Sur or later",
    "tel.mac.c2": "Apple Silicon chip or 64-bit Intel processor",
    "tel.mac.c3": "About 150 MB of disk space",
    "tel.mac.c4": "Which model? Apple menu  › About This Mac: “Chip Apple M…” = Apple Silicon, “Processor Intel” = Intel",
    "tel.mac.e1.t": "Download the archive",
    "tel.mac.e1.p": "Pick the version that matches your Mac. Safari unzips the <code>.zip</code> automatically; otherwise double-click it in Finder.",
    "tel.mac.e2.t": "Move the app to Applications",
    "tel.mac.e2.p": "Drag <code>AlgoCraft.app</code> from the Downloads folder to the <strong>Applications</strong> folder in Finder.",
    "tel.mac.e3.t": "First launch: right-click › Open",
    "tel.mac.e3.p": "The application is not notarised by Apple. <strong>Right-click</strong> (or Control-click) AlgoCraft, choose <strong>Open</strong>, then confirm <strong>Open</strong>. After that, a double-click is enough.",
    "tel.mac.e4.t": "Still blocked?",
    "tel.mac.e4.p": "Open <strong>System Settings › Privacy &amp; Security</strong>, scroll down to the message about AlgoCraft and click <strong>Open Anyway</strong>. If macOS says the app “is damaged”, run this in Terminal:",
    "tel.mac.e5.t": "For the curious: build it yourself",
    "tel.mac.e5.p": "With the .NET 8 SDK, from the <a href=\"https://github.com/Zut17/AlgoCraft\">GitHub repository</a>:",
    "tel.vs.t": "VS Code extension",
    "tel.vs.n": "Syntax highlighting, snippets and icons for <code>.agc</code> and <code>.agcexo</code> files in Visual Studio Code (Windows, macOS, Linux).",
    "tel.vs.b": "Download algocraft-5.0.0.vsix",
    "tel.vs.e1.t": "Download the .vsix file",
    "tel.vs.e1.p": "About a dozen kilobytes, no dependencies.",
    "tel.vs.e2.t": "Install it",
    "tel.vs.e2.p": "In VS Code: <strong>Extensions › ⋯ › Install from VSIX…</strong>, or in a terminal:",
    "tel.vs.e3.t": "Open an .agc file",
    "tel.vs.e3.p": "Highlighting and icons apply immediately; type <code>if</code>, <code>for</code> or <code>function</code> for snippets.",

    "eq.surtitre": "The team",
    "eq.titre": "A student project, <em class=\"accent\">built over three years.</em>",
    "eq.chapo": "This software was designed and developed over 3 years by CDWFS and TIPDA students as part of the Multi-tier Programming with .NET course, taught by their teacher.",
    "eq.groupeAlt": "The AlgoCraft team",
    "eq.groupeVide": "Our group photo is coming soon.",
    "eq.groupeLegende": "The AlgoCraft team · CDWFS and TIPDA",
    "eq.ens": "Supervising teacher",
    "eq.cours": "Multi-tier Programming with .NET",
    "eq.roleEns": "Teacher, project supervisor",
    "eq.promo1": "Classes of 2024 – 2026 and 2026 – 2027",
    "eq.promo2": "Class of 2025 – 2027",
    "eq.aide": "Photos appear as soon as they are placed in <code>img/equipe/</code> (file names: see <code>img/equipe/LISEZMOI.txt</code>); until then, initials stand in for them.",

    "faq.surtitre": "Frequently asked questions",
    "faq.titre": "Good <em class=\"accent\">to know.</em>",
    "faq.chapo": "Another question? The <a href=\"manual.html\" class=\"lien-manuel\">manual</a> answers almost everything, and the team handles the rest.",
    "faq.1.q": "Do I need an Internet connection?",
    "faq.1.r": "No: editing, running, translating and the flowchart all work completely offline. The Internet is only used for sharing, updates and links to this site.",
    "faq.2.q": "Which pseudocode syntax is accepted?",
    "faq.2.r": "The classic French syntax (Algorithme, Variables, Debut, Fin, Si… Alors, Pour… allant de… à, TantQue, Répéter… Jusqu'à, Fonction, Procedure, Structure) and its English equivalent (Algorithm, Begin, End, If… Then, For… from… to, While, Repeat… Until, Function, Procedure, Struct), plus lists, stacks and queues. Case and accents are ignored, and both languages can be mixed.",
    "faq.3.q": "How can I see the difference between pass by value and pass by reference?",
    "faq.3.r": "Start step-by-step mode (F10) and open the Memory tab: each routine call adds a frame; a by-value parameter is marked “copy”, an E/S (in/out) parameter shows an arrow to the caller's variable.",
    "faq.4.q": "Is the translated code really runnable?",
    "faq.4.r": "Yes: AlgoCraft generates a complete program (declarations, keyboard input, functions) that can be compiled or run directly. Every translation is checked by automated tests that compile and run it.",
    "faq.5.q": "Does it work on macOS?",
    "faq.5.r": "Yes: AlgoCraft for macOS includes the editor, checking, execution and translation, on Apple Silicon and Intel Macs (macOS 11 or later). The Windows version remains the most complete (stepping with memory, exercises, flowchart). See the macOS tab in the Download section.",
    "faq.6.q": "How do I create exercises for my class?",
    "faq.6.r": "An exercise is an .agcexo text file: a title, a statement, hints, visible tests and hidden tests. AlgoCraft grades the student's code, gives a mark out of 20 and produces a PDF report.",
    "faq.7.q": "Are my files sent over the Internet?",
    "faq.7.r": "No. Everything works offline; sharing only happens when you click a share button.",
    "faq.8.q": "Is the interface available in English?",
    "faq.8.r": "Yes: Language › English menu. Menus, error messages, autocompletion, examples (comments included) and the manual switch to English, on Windows and on Mac.",

    "contact.surtitre": "Contact",
    "contact.titre": "A question, a bug, <em class=\"accent\">an idea?</em>",
    "contact.chapo": "Your message opens in WhatsApp, already written: all you have to do is send it. For a problem, include the code of the algorithm concerned.",
    "contact.github": "Report a problem on GitHub",
    "contact.manuel": "Read the user manual",
    "form.nom": "Name",
    "form.email": "E-mail",
    "form.facultatif": "(optional)",
    "form.sujet": "Subject",
    "form.s1": "Question",
    "form.s2": "Report a problem",
    "form.s3": "Suggestion",
    "form.s4": "Teacher",
    "form.s5": "Other",
    "form.message": "Message",
    "form.envoyer": "Send the message",
    "form.envoyerWa": "Send on WhatsApp",
    "form.verifier": "Please check the highlighted fields.",
    "form.waOk": "WhatsApp opens with your message already written: just press Send.",
    "form.mailOk": "Your mail app opens with the message ready to send ",
    "form.nonRelie": "The form is not connected yet: fill in WHATSAPP_NUMERO in js/config.js.",
    "form.de": "From",

    "pied.desc": "A teaching editor for algorithmic pseudocode, for Windows and macOS.",
    "pied.produit": "Product",
    "pied.aide": "Help",
    "pied.projet": "Project",
    "pied.raccourcis": "Keyboard shortcuts",
    "pied.install": "Installation",
    "pied.faq": "FAQ",
    "pied.fait": "A free teaching project."
  };

  // Textes créés par le script (le français est ici, l'anglais dans EN)
  const FR_DYNAMIQUE = {
    "ex.copier": "Copier le code", "ex.copie": "Copié", "ex.copieImpossible": "Copie impossible",
    "ex.saisies": "Saisies utilisées : ", "ex.aucuneSaisie": "Aucune saisie", "ex.saisiesConsole": "Saisies : ",
    "form.envoyer": "Envoyer le message", "form.envoyerWa": "Envoyer sur WhatsApp",
    "form.verifier": "Merci de vérifier les champs signalés.",
    "form.waOk": "WhatsApp s'ouvre avec votre message déjà rédigé : il ne reste qu'à appuyer sur Envoyer.",
    "form.mailOk": "Votre messagerie s'ouvre avec le message prêt à envoyer ",
    "form.nonRelie": "Le formulaire n'est pas encore relié : renseignez WHATSAPP_NUMERO dans js/config.js.",
    "form.de": "De"
  };

  const CLE = "algocraft-langue";
  const origines = new Map();      // élément → texte français (contenu)
  const originesAttr = new Map();  // élément → { attribut: valeur française }
  const abonnes = [];
  let langue = "fr";
  let titreFr = "", descFr = "";

  function langueInitiale() {
    const p = new URLSearchParams(location.search).get("lang");
    if (p === "en" || p === "fr") return p;
    try { const s = localStorage.getItem(CLE); if (s === "en" || s === "fr") return s; } catch (e) { /* stockage indisponible */ }
    return /^fr\b/i.test(navigator.language || "fr") ? "fr" : "en";
  }

  function t(cle) {
    if (langue === "en" && EN[cle] !== undefined) return EN[cle];
    if (FR_DYNAMIQUE[cle] !== undefined) return FR_DYNAMIQUE[cle];
    const el = document.querySelector(`[data-i18n="${cle}"]`);
    return el && origines.has(el) ? origines.get(el) : (EN[cle] || cle);
  }

  function memoriser() {
    document.querySelectorAll("[data-i18n]").forEach(el => origines.set(el, el.innerHTML));
    document.querySelectorAll("[data-i18n-attr]").forEach(el => {
      const o = {};
      el.dataset.i18nAttr.split(";").forEach(p => { const [a] = p.split(":"); o[a.trim()] = el.getAttribute(a.trim()); });
      originesAttr.set(el, o);
    });
    titreFr = document.title;
    const d = document.querySelector('meta[name="description"]');
    descFr = d ? d.content : "";
  }

  function appliquer() {
    const en = langue === "en";
    document.documentElement.lang = langue;
    origines.forEach((fr, el) => {
      const cle = el.dataset.i18n;
      el.innerHTML = en && EN[cle] !== undefined ? EN[cle] : fr;
    });
    originesAttr.forEach((o, el) => {
      el.dataset.i18nAttr.split(";").forEach(p => {
        const [a, cle] = p.split(":").map(s => s.trim());
        el.setAttribute(a, en && EN[cle] !== undefined ? EN[cle] : o[a]);
      });
    });
    document.title = en ? EN["meta.title"] : titreFr;
    const d = document.querySelector('meta[name="description"]');
    if (d) d.content = en ? EN["meta.desc"] : descFr;
    // Le manuel a une page par langue
    document.querySelectorAll("#lienManuel, .lien-manuel").forEach(a => {
      const ancre = a.dataset.ancre ? "#" + a.dataset.ancre : "";
      a.setAttribute("href", (en ? "manual.html" : "manuel.html") + ancre);
    });
    document.querySelectorAll("[data-langue-site]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.langueSite === langue)));
    abonnes.forEach(f => { try { f(langue); } catch (e) { console.error(e); } });
  }

  function definir(l) {
    langue = l === "en" ? "en" : "fr";
    try { localStorage.setItem(CLE, langue); } catch (e) { /* stockage indisponible */ }
    appliquer();
  }

  window.I18N = {
    get langue() { return langue; },
    t,
    definir,
    surChangement(f) { abonnes.push(f); }
  };

  function demarrer() {
    memoriser();
    langue = langueInitiale();
    document.querySelectorAll("[data-langue-site]").forEach(b => b.addEventListener("click", () => definir(b.dataset.langueSite)));
    appliquer();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", demarrer);
  else demarrer();
})();
