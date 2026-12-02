// ═══════════════════════════════════════════════════════════════════════
//  Réglages du site AlgoCraft — à compléter avant la mise en ligne
// ═══════════════════════════════════════════════════════════════════════
window.ALGOCRAFT_CONFIG = {
  // Numéro WhatsApp qui reçoit les messages du formulaire de contact.
  // Format international, chiffres seuls, sans « + » ni espaces : ex. Cameroun 2376XXXXXXXX, France 337XXXXXXXX.
  // S'il est rempli, le formulaire ouvre WhatsApp avec le message déjà rédigé (prioritaire sur le reste).
  WHATSAPP_NUMERO: "237650310354",

  // Adresse (URL) du service qui reçoit le formulaire de contact — pas une adresse e-mail seule.
  // FormSubmit : https://formsubmit.co/ajax/votre-adresse — au premier message envoyé, FormSubmit écrit
  // à cette adresse pour confirmer : cliquez sur le lien d'activation, sinon rien n'est transmis.
  // Formspree : https://formspree.io/f/xxxxxxx
  // Laisser vide : le formulaire ouvre la messagerie du visiteur vers CONTACT_EMAIL.
  FORMULAIRE_ENDPOINT: "https://formsubmit.co/ajax/zuteuhenrywilliam@gmail.com",

  // Adresse e-mail de l'équipe (utilisée si FORMULAIRE_ENDPOINT est vide).
  CONTACT_EMAIL: "zuteuhenrywilliam@gmail.com",

  // Liens de téléchargement : des adresses du site, redirigées dans vercel.json (« redirects »)
  // vers les fichiers réels. Le site ne montre ainsi aucune adresse de dépôt. Pour une nouvelle
  // version, changez la destination dans vercel.json, pas ici.
  LIEN_TELECHARGEMENT: "/telecharger/windows",
  LIEN_MAC_ARM: "/telecharger/mac-arm",
  LIEN_MAC_INTEL: "/telecharger/mac-intel"

};
