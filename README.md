# Site web officiel de MakkaDev

Site vitrine de **MakkaDev**, organisation de formation numérique et de solutions digitales basée à Chagoua, N'Djamena (Tchad).

Le site est entièrement statique : **HTML5, CSS3 et JavaScript vanilla (ES6+)**, sans framework, sans backend et sans base de données. Le formulaire de contact repose sur **Netlify Forms** et la carte sur un **embed Google Maps** (sans clé API).

---

## Sommaire

1. [Contenu du projet](#1-contenu-du-projet)
2. [Lancer le site localement](#2-lancer-le-site-localement)
3. [Déployer sur Netlify](#3-déployer-sur-netlify)
4. [Activer Netlify Forms et les notifications e-mail](#4-activer-netlify-forms-et-les-notifications-e-mail)
5. [Remplacer le domaine d'exemple](#5-remplacer-le-domaine-dexemple)
6. [Configurer les réseaux sociaux](#6-configurer-les-réseaux-sociaux)
7. [Remplacer les images et les visuels d'illustration](#7-remplacer-les-images-et-les-visuels-dillustration)
8. [Modifier les coordonnées et les messages WhatsApp](#8-modifier-les-coordonnées-et-les-messages-whatsapp)
9. [Point de vigilance éditorial](#9-point-de-vigilance-éditorial)
10. [Checklist avant mise en ligne](#10-checklist-avant-mise-en-ligne)

---

## 1. Contenu du projet

```text
makkadev-website/
├── index.html              Page d'accueil
├── about.html              Page À propos
├── formations.html         Formations & Services (7 sections)
├── galerie.html            Galerie filtrable + visionneuse (lightbox)
├── contact.html            Coordonnées, formulaire Netlify, carte
├── 404.html                Page d'erreur personnalisée (servie automatiquement par Netlify)
├── merci.html              Page de confirmation (repli sans JavaScript du formulaire)
├── favicon.ico
├── robots.txt
├── sitemap.xml
├── _headers                En-têtes HTTP et cache pour Netlify
├── README.md
├── assets/
│   ├── fonts/              Polices auto-hébergées Inter et Manrope (woff2)
│   ├── icons/              apple-touch-icon.png
│   └── images/
│       ├── logo.png, logo-mark.png, logo-original.jpg
│       ├── hero.webp, about-team.webp, og-image.jpg
│       ├── formations/     7 visuels de formations
│       └── workshops/      12 visuels de la galerie (illustrations Pexels)
├── css/
│   └── style.css           Feuille de style unique (variables, composants, responsive)
└── js/
    ├── config.js           Configuration centrale (contact, WhatsApp, réseaux sociaux, formulaire)
    ├── main.js             Navigation mobile, animations, retour en haut, galerie/lightbox
    └── contact.js          Validation française et envoi AJAX du formulaire vers Netlify
```

**Choix techniques**

- Aucune dépendance externe : polices **Inter** (texte) et **Manrope** (titres) auto-hébergées dans `assets/fonts/`, icônes en SVG intégré.
- Palette de marque extraite du logo : bleu marine `#1c2f5a`, cyan `#00aaff`, blanc.
- Les animations respectent `prefers-reduced-motion`, la navigation clavier et les focus visibles.
- Les images sous la ligne de flottaison sont chargées en `loading="lazy"` avec des dimensions `width`/`height` définies.

---

## 2. Lancer le site localement

Le site fonctionne avec n'importe quel serveur de fichiers statiques. **Utilisez un serveur local** plutôt qu'un double-clic sur un fichier `.html` : les liens, les polices et les redirections se comportent comme en production.

### Option A — Python (recommandé, déjà installé sur la plupart des systèmes)

À la racine du dossier `makkadev-website/` :

```bash
python -m http.server 8000
```

Puis ouvrez <http://localhost:8000/> dans votre navigateur.

### Option B — Extension « Live Server » de VS Code

Installez l'extension **Live Server**, faites un clic droit sur `index.html` puis **Open with Live Server**.

### Option C — Netlify CLI (pour tester aussi les formulaires)

```bash
npm install -g netlify-cli
netlify dev
```

> **À savoir :** en local, l'envoi du formulaire de contact échoue volontairement (message d'erreur affiché) car Netlify Forms n'existe que sur un site déployé sur Netlify. Le formulaire affiche un message de succès **uniquement** lorsque Netlify répond favorablement. Pour tester le parcours complet, déployez un site de prévisualisation Netlify (étape 3).

---

## 3. Déployer sur Netlify

Aucune commande de build n'est nécessaire : le dossier `makkadev-website/` est publié tel quel.

### Méthode 1 — Glisser-déposer (la plus simple)

1. Créez un compte sur <https://app.netlify.com/>.
2. Dans **Sites**, glissez-déposez le dossier `makkadev-website/` dans la zone **Drag and drop your site output folder here**.
3. Netlify publie le site sur une adresse du type `https://nom-aleatoire.netlify.app`.
4. Renommez le site (**Site configuration → General → Site details → Change site name**) ou ajoutez votre domaine personnalisé (**Domain management**).

### Méthode 2 — Git + déploiement continu

1. Poussez le dossier `makkadev-website/` dans un dépôt Git (GitHub, GitLab ou Bitbucket).
2. Sur Netlify : **Add new site → Import an existing project**, choisissez le dépôt.
3. Laissez **Build command** vide et indiquez `makkadev-website` (ou `.` si le dépôt contient directement le site) comme **Publish directory**.
4. Chaque `git push` redéploie automatiquement le site.

### Méthode 3 — Netlify CLI

```bash
cd makkadev-website
netlify deploy --dir=. --prod
```

### Après déploiement

- La page `404.html` est automatiquement utilisée par Netlify pour les adresses introuvables (ses liens sont en chemins absolus `/...` pour fonctionner depuis n'importe quelle URL).
- Le fichier `_headers` applique des en-têtes de sécurité de base et des règles de cache (cache long pour `/assets/*`, revalidation pour les pages HTML).
- Vérifiez le rendu sur mobile, tablette et ordinateur.

---

## 4. Activer Netlify Forms et les notifications e-mail

Le formulaire de la page `contact.html` est déjà prêt pour Netlify :

- `name="contact"`, `method="POST"`, `data-netlify="true"` ;
- champ caché `form-name="contact"` ;
- piège anti-spam `netlify-honeypot="bot-field"` ;
- `action="/merci.html"` pour le repli sans JavaScript.

### 4.1 Vérifier la détection du formulaire

1. Déployez le site sur Netlify (étape 3).
2. Dans le tableau de bord Netlify, ouvrez **Forms** (ou **Site configuration → Forms**).
3. Le formulaire **contact** doit apparaître dans la liste. S'il n'apparaît pas, redéployez le site (**Deploys → Trigger deploy → Deploy site**) : la détection s'effectue à chaque déploiement.
4. Envoyez un message de test depuis la page Contact. Le message doit apparaître dans **Forms → contact** et le visiteur doit voir le panneau de confirmation dans la page.
5. Sans JavaScript, le formulaire est envoyé à Netlify puis redirige vers `/merci.html`.

**Fonctionnement côté JavaScript (`js/contact.js`) :**

- validation en français de tous les champs (nom, e-mail, téléphone facultatif, sujet, type de demande, message, consentement) ;
- affichage des erreurs sous chaque champ et focus sur le premier champ invalide ;
- désactivation du bouton et libellé « Envoi en cours… » pendant l'envoi ;
- protection contre les doubles envois ;
- requête `POST` vers `/` avec `form-name=contact` ;
- message de succès affiché **uniquement** si la réponse HTTP est réussie ; sinon, message d'erreur en français avec les solutions de repli (e-mail, WhatsApp).

### 4.2 Configurer les notifications e-mail vers `makkadev.center@gmail.com`

1. Dans Netlify : **Site configuration → Forms → Form notifications** (ou **Forms → contact → Notifications**).
2. Cliquez sur **Add notification → Email notification**.
3. Renseignez :
   - **Event to listen for** : `New form submission` (nouvelle soumission) ;
   - **Send to** : `makkadev.center@gmail.com` ;
   - **Subject** (facultatif) : par exemple `Nouveau message depuis le site MakkaDev`.
4. Enregistrez, puis renvoyez un message de test pour vérifier la réception (pensez à regarder dans les spams lors du premier envoi).
5. Ajoutez éventuellement une seconde notification (ex. copie vers un autre e-mail de l'équipe).

> Netlify inclut un filtrage anti-spam automatique en plus du champ `bot-field`. Les soumissions restent consultables dans **Forms → contact** (export CSV possible).

---

## 5. Remplacer le domaine d'exemple

Le domaine `https://www.makkadev.example` est un **espace réservé** présent dans les balises SEO et les fichiers de référencement. Avant la mise en ligne définitive, remplacez-le par votre domaine réel (par exemple `https://makkadev.netlify.app` ou `https://www.makkadev.td`) dans :

| Fichier | Éléments concernés |
| --- | --- |
| `index.html`, `about.html`, `formations.html`, `galerie.html`, `contact.html` | `link rel="canonical"`, `og:url`, `og:image`, `twitter:image` |
| `index.html` | bloc JSON-LD `EducationalOrganization` (`url`, `logo`, `image`) |
| `sitemap.xml` | toutes les balises `<loc>` |
| `robots.txt` | ligne `Sitemap:` |
| `js/config.js` | `siteUrl` |

Exemple de remplacement rapide (PowerShell, depuis le dossier du site, avec votre domaine à la place de `https://www.makkadev.td`) :

```powershell
Get-ChildItem -Recurse -Include *.html,*.xml,*.txt,*.js |
  ForEach-Object {
    (Get-Content $_.FullName -Raw -Encoding UTF8).Replace('https://www.makkadev.example', 'https://www.makkadev.td') |
      Set-Content $_.FullName -Encoding UTF8 -NoNewline
  }
```

Vérifiez ensuite que `README.md` n'a pas été modifié par cette commande.

---

## 6. Configurer les réseaux sociaux

Tous les réseaux sont centralisés dans **`js/config.js`**, objet `social` :

```js
social: {
  facebook:  { url: "", ... },
  instagram: { url: "", ... },
  linkedin:  { url: "", ... },
  whatsapp:  { url: "https://wa.me/23585976997", ... },
  email:     { url: "mailto:makkadev.center@gmail.com", ... }
}
```

Les URL officielles Facebook, Instagram et LinkedIn **n'ont pas encore été fournies** (la page Facebook exacte de MakkaDev n'a pas non plus pu être récupérée automatiquement depuis les moteurs de recherche publics) : elles sont donc laissées vides. Dans ce cas, le site affiche des pastilles « à venir » non cliquables (aucun faux lien n'est créé) et le bouton Facebook de la galerie reste désactivé.

Pour activer un réseau :

1. Ouvrez `js/config.js`.
2. Collez l'URL complète dans `url`, par exemple :
   ```js
   facebook: {
     label: "Facebook",
     url: "https://www.facebook.com/PageOfficielleMakkaDev",
     ...
   }
   ```
3. Enregistrez : tous les emplacements du site se mettent à jour automatiquement au chargement de la page :
   - pastilles du pied de page (toutes les pages) ;
   - cartes de la page Contact ;
   - bouton **« Retrouvez toutes nos activités sur Facebook »** de la galerie ;
   - `aria-label`, `target="_blank"` et `rel="noopener noreferrer"` sont gérés par `js/main.js`.

Pour WhatsApp, le numéro est défini dans `contact.whatsappDigits` (chiffres uniquement, sans `+` ni espaces). Les liens `data-whatsapp` sont reconstruits automatiquement avec un message prérempli encodé.

---

## 7. Remplacer les images et les visuels d'illustration

### 7.1 Logo et images principales

| Fichier | Usage | Format conseillé |
| --- | --- | --- |
| `assets/images/logo.png` | Logo complet (favicon, partages, JSON-LD) | PNG, 640 × 640 |
| `assets/images/logo-mark.png` | Marque seule dans l'en-tête et le pied de page | PNG transparent, 512 × 512 |
| `assets/images/hero.webp` | Image principale de l'accueil | WebP, ~1120 × 1400 |
| `assets/images/about-team.webp` | Image de la page À propos | WebP, ~1100 × 1000 |
| `assets/images/og-image.jpg` | Aperçu lors des partages (Open Graph / Twitter) | JPEG, 1200 × 630 |
| `assets/icons/apple-touch-icon.png` | Icône iOS | PNG, 180 × 180 |
| `favicon.ico` | Favicon | ICO 32 × 32 ou 48 × 48 |

Pour remplacer une image, conservez **le même nom de fichier** (ou mettez à jour `src`, `width` et `height` dans le HTML). Si les dimensions réelles changent, adaptez les attributs `width`/`height` pour éviter les décalages de mise en page.

### 7.2 Visuels de formations (`assets/images/formations/`)

Les 7 visuels (`bureautique.webp`, `design-graphique.webp`, `marketing-digital.webp`, `donnees-spss.webp`, `intelligence-artificielle.webp`, `gestion-projet.webp`, `solutions-digitales.webp`) sont des photos d'illustration. Ils sont utilisés sur l'accueil et la page Formations. Remplacez-les par des photos réelles de MakkaDev (mêmes noms de fichiers, format WebP ~960 × 720) et adaptez les textes `alt` si nécessaire.

### 7.3 Galerie (`galerie.html` et `assets/images/workshops/`)

Les 12 images `gallery-01.webp` à `gallery-12.webp` sont des **photos libres de droits Pexels** clairement signalées comme « Visuel d'illustration » (bandeau de la galerie, légendes des vignettes, description de la visionneuse et attribut `data-credit`).

Quand les photos officielles MakkaDev sont disponibles :

1. Remplacez chaque fichier `assets/images/workshops/gallery-XX.webp` par la photo réelle (WebP, largeur ~1000 px minimum).
2. Dans `galerie.html`, pour chaque vignette `<button class="gallery-item" data-gallery-item ...>` :
   - adaptez `data-title`, `data-description` et l'attribut `alt` de l'image ;
   - **supprimez** `data-credit="Visuel d'illustration — Pexels…"` (ou remplacez-le par la mention réelle, ex. « Photo officielle MakkaDev ») ;
   - adaptez `data-category` et `data-category-label` si la catégorie change (`formations`, `ateliers-pratiques`, `participants`, `activites-numeriques`, `evenements`) ;
   - mettez à jour `width` et `height` selon le ratio réel.
3. Remplacez la légende `<span class="gallery-item__caption">…<span>Visuel d'illustration</span></span>` par le vrai titre / la vraie mention.
4. Une fois toutes les photos remplacées, supprimez le bandeau d'avertissement `<div class="illustration-note gallery-disclosure">…</div>` et adaptez la meta description de `galerie.html` si besoin.
5. Les compteurs par catégorie sont recalculés automatiquement par `js/main.js` (aucune modification manuelle nécessaire). Vérifiez simplement que les catégories utilisées correspondent aux boutons de filtre.

> N'ajoutez pas de légendes inventées : ne décrivez une activité que si elle est identifiable et confirmée. N'utilisez pas de photos Pexels en les présentant comme de vraies activités MakkaDev.

---

## 8. Modifier les coordonnées et les messages WhatsApp

- **`js/config.js`** :
  - `contact.email`, `contact.phoneDisplay`, `contact.phoneHref`, `contact.whatsappDigits`, `contact.address` ;
  - `whatsapp.defaultMessage` (message prérempli par défaut) ;
  - `social.whatsapp.url`, `social.email.url` ;
  - `form.name` (`contact`, à garder identique au formulaire Netlify) et `form.endpoint` (`/`).
- Les liens `data-config="email"` et `data-whatsapp` sont mis à jour automatiquement au chargement. Les textes visibles (numéro, adresse, e-mail) et les liens `mailto:`/`tel:` sont toutefois écrits dans les pages HTML : si vous changez une coordonnée, recherchez l'ancienne valeur dans tous les fichiers `.html` pour la remplacer partout.
- Les messages WhatsApp propres à chaque formation sont définis dans les attributs `data-wa-message` des boutons de `index.html` et `formations.html`.

---

## 9. Point de vigilance éditorial

Le contenu respecte une règle stricte : **ne rien inventer** (pas de prix, durées, certificats, dates de session, statistiques, partenariats, avis, noms de formateurs ni comptes sociaux fictifs).

Éléments à faire valider par la direction de MakkaDev avant la mise en ligne :

- **Mission et vision** (`about.html`, section « Notre cap ») : formulations de travail proposées lors de la conception du site (signalées par un commentaire HTML dans le fichier). À valider ou ajuster.
- **Coordonnées sociales** : URL Facebook, Instagram et LinkedIn à renseigner dans `js/config.js` (voir étape 6).
- **Adresse / carte** : le repère Google Maps est construit à partir de l'adresse textuelle et la position exacte du local n'est pas vérifiée ; la page Contact l'indique clairement.
- **Images** : les visuels de formations et la galerie sont des illustrations, pas des photos réelles de MakkaDev (voir étape 7).
- **Domaine** : `https://www.makkadev.example` est un espace réservé (voir étape 5).
- **Horaires, tarifs, sessions** : non renseignés (non fournis). Les pages renvoient vers le contact : « Contactez-nous pour connaître les prochaines sessions et les modalités d'inscription. »

---

## 10. Checklist avant mise en ligne

- [ ] Déployer le dossier sur Netlify et vérifier que la page **404** s'affiche pour une URL inexistante (ex. `/page-inconnue`).
- [ ] Remplacer `https://www.makkadev.example` par le domaine réel (étape 5).
- [ ] Vérifier la détection du formulaire **contact** dans Netlify Forms et activer la notification e-mail vers `makkadev.center@gmail.com` (étape 4).
- [ ] Envoyer un message de test depuis le site déployé (succès + réception e-mail + visibilité dans **Forms**).
- [ ] Tester le repli sans JavaScript (désactiver JS et envoyer le formulaire : redirection vers `/merci.html`).
- [ ] Renseigner les URL Facebook, Instagram et LinkedIn dans `js/config.js` (étape 6).
- [ ] Vérifier que le bouton Facebook de la galerie ouvre bien la page officielle une fois l'URL renseignée.
- [ ] Remplacer les images d'illustration par les visuels officiels si disponibles (étape 7).
- [ ] Faire valider la mission et la vision de la page À propos.
- [ ] Vérifier le numéro WhatsApp et les messages préremplis (boutons de l'accueil, de la page Formations, de la page Contact).
- [ ] Tester sur mobile : menu hamburger, ouverture/fermeture, fermeture après clic sur un lien, touche Échap.
- [ ] Tester la galerie : filtres, ouverture de la visionneuse, flèches gauche/droite, Échap, focus clavier.
- [ ] Vérifier l'absence d'erreur dans la console du navigateur et l'absence d'images manquantes.
- [ ] Contrôler l'affichage de la carte Google Maps et le lien « Ouvrir l'itinéraire ».

---

© 2026 MakkaDev. Tous droits réservés.
