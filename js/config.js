/*
 * ============================================================================
 * MakkaDev — Configuration centrale
 * ----------------------------------------------------------------------------
 * Modifiez uniquement ce fichier pour mettre à jour les coordonnées,
 * le numéro WhatsApp et les liens vers les réseaux sociaux.
 *
 * RÉSEAUX SOCIAUX :
 * - Laissez url = "" tant que le lien officiel n'est pas connu : le site
 *   affiche alors un badge « à venir » et ne crée aucun lien factice.
 * - Pour activer un réseau, collez son URL complète, par exemple :
 *     facebook: { url: "https://www.facebook.com/nom-de-la-page", ... }
 *   puis enregistrez et rechargez les pages.
 * ============================================================================
 */
window.MAKKADEV_CONFIG = {
  /* URL publique du site, une fois le domaine ou le sous-domaine Netlify connu */
  siteUrl: "https://www.makkadev.example",

  contact: {
    email: "makkadev.center@gmail.com",
    phoneDisplay: "+235 85 97 69 97",
    phoneHref: "tel:+23585976997",
    whatsappDigits: "23585976997",
    address: "Chagoua, derrière l'Ambassade des États-Unis, N'Djamena, Tchad"
  },

  whatsapp: {
    defaultMessage:
      "Bonjour MakkaDev, je souhaite obtenir des informations sur vos formations et vos services."
  },

  /*
   * Réseaux sociaux et canaux de contact.
   * Facebook, Instagram et LinkedIn sont volontairement sans URL tant que les
   * liens officiels n'ont pas été fournis par MakkaDev.
   */
  social: {
    facebook: {
      label: "Facebook",
      url: "",
      ariaLabel: "MakkaDev sur Facebook",
      placeholderStatus: "Lien à venir — page officielle non configurée",
      activeStatus: "Visiter la page Facebook"
    },
    instagram: {
      label: "Instagram",
      url: "",
      ariaLabel: "MakkaDev sur Instagram",
      placeholderStatus: "Lien à venir — compte non configuré",
      activeStatus: "Visiter le compte Instagram"
    },
    linkedin: {
      label: "LinkedIn",
      url: "",
      ariaLabel: "MakkaDev sur LinkedIn",
      placeholderStatus: "Lien à venir — page non configurée",
      activeStatus: "Visiter la page LinkedIn"
    },
    whatsapp: {
      label: "WhatsApp",
      url: "https://wa.me/23585976997",
      ariaLabel: "Contacter MakkaDev sur WhatsApp",
      placeholderStatus: "Lien à venir",
      activeStatus: "Discuter sur WhatsApp"
    },
    email: {
      label: "E-mail",
      url: "mailto:makkadev.center@gmail.com",
      ariaLabel: "Envoyer un e-mail à MakkaDev",
      placeholderStatus: "Lien à venir",
      activeStatus: "Envoyer un e-mail"
    }
  },

  /* Formulaire Netlify : nom du formulaire et point d'envoi AJAX */
  form: {
    name: "contact",
    endpoint: "/"
  }
};
