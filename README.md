# Site web d'AlgoCraft

Site statique de présentation (HTML, CSS, JavaScript sans dépendance), prêt pour Vercel.

| Fichier | Rôle |
|---|---|
| `index.html` | Page d'accueil : fonctionnalités, étapes, exemples, téléchargement, équipe, questions fréquentes, contact |
| `manuel.html` | Manuel d'utilisation complet (le même que celui livré avec l'application, touche F1) |
| `css/style.css` | Styles. La direction artistique (typographies, couleurs, grille) est décrite en tête du fichier |
| `js/config.js` | **Réglages à compléter** : adresse du formulaire de contact, e-mail, lien de téléchargement |
| `js/exemples.js` | Exemples générés par l'application (code, sortie, Python, Java, algorigramme SVG) |
| `js/main.js` | Comportements : menu sur petit écran, exemples, formulaire |
| `telechargements/` | Emplacement de `AlgoCraft-5.0-win-x64.zip` (créé par `publier-application.ps1`) |
| `vercel.json` | Réglages Vercel (URL propres, téléchargement forcé des archives, en-têtes de sécurité, cache des images) |
| `robots.txt`, `sitemap.xml` | Référencement : pages à indexer (adresse `https://algocraft-wheat.vercel.app/`) |
| `site.webmanifest`, `img/icone-*.png`, `img/apple-touch-icon.png` | Icônes d'application (écran d'accueil mobile, onglets) |
| `img/og-algocraft.png` | Image d'aperçu lors d'un partage (WhatsApp, LinkedIn, X…) |
| `img/fichier-agc.svg`, `img/fichier-agcexo.svg` | Icônes des fichiers AlgoCraft (les mêmes que dans Windows et VS Code) |
| `telechargements/algocraft-5.0.0.vsix` | Extension VS Code (coloration, extraits, icônes de fichiers) |

## Qualité (version 5)

- **W3C** : `index.html`, `manuel.html` et `css/style.css` passent le validateur Nu (aucune erreur) :
  `npx vnu-jar` ou https://validator.w3.org/nu/.
- **Référencement** : titre et description par page, URL canonique, Open Graph / X, données structurées
  JSON-LD (`SoftwareApplication`, `FAQPage`, `Organization`), sitemap et robots.txt.
- **Responsive** : typographie fluide (`clamp`), grilles auto-adaptatives, cibles tactiles de 44 px,
  très petits écrans (≤ 380 px), téléphone à l'horizontale, grands écrans (≥ 1600 px), impression.
- **Accessibilité** : onglets ARIA utilisables au clavier (flèches, Début, Fin), lien d'évitement, mouvement réduit.

## Mise en ligne

1. Fabriquer l'archive : `.\publier-application.ps1` à la racine de la solution.
2. Compléter `js/config.js` :
   - `FORMULAIRE_ENDPOINT` : adresse d'un service de formulaires (Formspree, FormSubmit…) ;
   - ou `CONTACT_EMAIL` : le formulaire ouvre alors la messagerie du visiteur.
3. Déployer le dossier `site-web` sur Vercel (projet existant `algo-craft-ten` : « Root Directory » = `site-web`), ou `vercel --prod` depuis ce dossier.

L'application ouvre ce site depuis **Aide › Site web d'AlgoCraft**, le bouton **En savoir plus** de la fenêtre À propos, et **Aide › Télécharger / Nous contacter**. L'adresse est définie à un seul endroit : `Metier/Liens.cs` (`Liens.SiteWeb`).
