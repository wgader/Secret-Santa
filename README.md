# Mini-Projet (6h) — Application Web « Secret Santa »

## 1. Contexte & Objectif

À l'approche des fêtes de fin d'année, vous devez concevoir et développer une Single Page Application (SPA) ludique et interactive permettant d'organiser un **Secret Santa** (Père Noël Secret) entre amis ou collègues sur un seul appareil partagé (mode _Pass & Play_).

## 2. Contraintes Techniques

- **Framework :** React (initialisé avec **Vite**).
- **Styling (au choix) :** **StyleX** (architecture atomique, tokens/thèmes) **ou Tailwind CSS** (classes utilitaires, configuration du thème personnalisé).
- **Animations (au choix) :** **Motion** (`motion/react`), **GSAP** ou **Anime.js**. _Les transitions CSS simples ne suffisent pas : les animations clés doivent être pilotées par la librairie choisie._
- **Persistance (Bonus) :** Sauvegarde de la liste et du tirage dans le `localStorage` pour conserver la session en cas de rechargement de la page.
- **Responsive Design :** L'application doit être utilisable sur mobile et tablette (mode _Pass & Play_).

## 3. Cahier des Charges Fonctionnel

### Écran 1 : Accueil (Landing)

- Présentation du concept avec une identité visuelle soignée (ambiance festive, hivernale ou décalée).
- Animation d'entrée (éléments décoratifs, typographie, apparition du contenu).
- Bouton d'action principal (CTA) permettant d'accéder à la configuration du tirage.

### Écran 2 : Saisie des participants

- Champ d'ajout de prénom avec validation :
- Interdiction d'ajouter un champ vide.
- Interdiction des doublons (insensible à la casse : _"Lucas"_ = _"lucas"_).
- Validation possible via la touche `Entrée` ou un bouton dédié.

- Affichage dynamique de la liste des participants avec possibilité de **supprimer** un nom.
- Animations d'entrée et de sortie lors de l'ajout ou de la suppression d'un participant dans la liste.
- Blocage du lancement tant qu'il n'y a pas **au moins 3 participants**.

### Écran 3 : Tirage & Révélation des combinaisons

- **Algorithme de tirage :** Aucun participant ne peut s'offrir un cadeau à lui-même.
- **Parcours de révélation (Anti-Spoiler) :**
- L'application ne doit **jamais** afficher toutes les paires en clair simultanément par défaut.
- Chaque participant clique sur son nom, déclenche une animation de révélation (carte qui se retourne, enveloppe qui s'ouvre, machine à sous...) pour découvrir à qui il offre un cadeau, puis referme/valide son tour avant de passer l'appareil au suivant.

- **Vue Organisateur (Optionnelle / Protégée) :** Un bouton _"Voir le récapitulatif complet"_ protégé par une confirmation (modale _"Êtes-vous sûr ? Attention aux spoilers"_) permettant d'afficher toutes les combinaisons en cas d'oubli.

## 4. Livrables Attendus

**Dépôt Git** (sans `node_modules`) contenant le code source propre, structuré et commenté + Github Pages ou Vercel pour la démonstration en ligne.

## 5. Barème Indicatif (/20)

| Critère                             | Détails                                                                                                                                 | Points    |
| ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| **Architecture React & Logique JS** | Découpage en composants, gestion des états, validation des formulaires, algorithme de tirage sans auto-attribution.                     | **6 pts** |
| **Intégration & Architecture CSS**  | Maîtrise de **StyleX** ou **Tailwind CSS**, design responsive (mobile-first conseillé pour le mode _Pass & Play_), cohérence graphique. | **5 pts** |
| **Animations & Micro-interactions** | Pertinence et fluidité des animations (transitions d'écrans, liste, révélation du tirage) via la lib choisie.                           | **5 pts** |
| **Expérience Utilisateur (UX)**     | Parcours anti-spoiler fonctionnel, clarté des retours utilisateurs (messages d'erreur, états vides).                                    | **4 pts** |

# Cadeau

[css-wrapped-2026](https://chrome.dev/css-wrapped-2026)

# Santa-Secret

---

# Réalisation — « Santa Secret, Maison du Père Noël Secret »

**Démo en ligne : [secret-santa-two-sage.vercel.app](https://secret-santa-two-sage.vercel.app)**
(déployée sur Vercel à chaque push sur `main`)

| Accueil (mobile)                                           | Saisie des invités                                         | Révélation                                                 | Récapitulatif protégé                                                    |
| ---------------------------------------------------------- | ---------------------------------------------------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------ |
| ![Accueil sur mobile](docs/screenshots/mobile-accueil.png) | ![Saisie des invités](docs/screenshots/mobile-invites.png) | ![Carte retournée](docs/screenshots/mobile-revelation.png) | ![Récapitulatif organisateur](docs/screenshots/mobile-recapitulatif.png) |

![Accueil sur ordinateur](docs/screenshots/desktop-accueil.png)
![Écran de tirage sur ordinateur](docs/screenshots/desktop-tirage.png)

Direction artistique : affiche d'hiver de grand magasin. Lettrage gouache déformé
(Bagel Fat One + filtre SVG « papier découpé ») pour les titres, les boutons et les prénoms ;
Syne (grotesque dessinée pour un centre d'art parisien) pour le texte. Bordeaux / vermillon
sur papier crème. Silhouettes générées puis détourées, utilisées comme masques CSS pour suivre
les tokens de couleur.

## Lancer le projet

```bash
npm install
npm run dev      # développement
npm run build    # build de production (dist/)
npm test         # tests unitaires (Vitest)
npm run lint     # ESLint (règles React Hooks incluses)
npm run format   # Prettier (+ tri des classes Tailwind)
```

## Stack

React 19 · Vite · Tailwind CSS v4 · Motion (`motion/react`) · Vitest · ESLint · Prettier

## Architecture

```
src/
├── App.jsx                     # état global + choix de l'écran
├── styles/global.css           # tokens (@theme), @layer base / components, @utility
├── state/santaReducer.js       # toute la logique métier (actions)
├── hooks/                      # usePersistentReducer (localStorage), useBodyScrollLock,
│                               # useScreenDelay (entrée des écrans après le chargement)
├── lib/
│   ├── draw.js                 # algorithme de tirage (dérangement équitable)
│   ├── guests.js               # validation (vide, doublon casse/accents), formatage
│   └── random.js, cx.js
├── data/                       # ressorts/courbes Motion partagés, silhouettes
├── components/
│   ├── ui/                     # Button, Lettering, FitText, Dialog, ConfirmDialog, Notice
│   ├── layout/                 # SiteHeader, SiteFooter, Screen, PageLoader
│   └── graphics/               # CutoutFilter (SVG), Cutout (silhouette masquée),
│                               # Decor (neige, boules, étincelles, tampon — en SVG)
└── features/
    ├── landing/                # Écran 1 : affiche HO HO HO!, vitrine, bandeau « Chut ! »
    ├── guests/                 # Écran 2 : saisie des invités
    └── draw/                   # Écran 3 : tirage, carte à retourner, récapitulatif
```

## Design system

- **Primitives** (`--color-oxblood-800`, `--color-paper-100`…) déclarées dans `@theme`,
  jamais utilisées directement dans les composants.
- **Tokens sémantiques** (`surface`, `ink`, `brand`, `accent`, `line`, `danger`…) dans
  `@theme inline` : ce sont eux que consomment les classes (`bg-surface`, `text-brand`).
- Composants CSS (`.btn`, `.field`, `.paper`, `.lettering`, `.label`, `.lead`) dans
  `@layer components` via `@apply`. Toutes les tailles en `rem`.
- Utilitaire `text-fit` + `@container` : les prénoms longs rétrécissent puis passent à la
  ligne au lieu de déborder (cartes, listes, récapitulatif).
- Mobile-first : styles de base pour le téléphone, `md:` (tablette) puis `lg:` (desktop).
- HTML sémantique, sans `<div>` : `header`, `main`, `section`, `article`, `figure`,
  `hgroup`, `menu` (groupes d'actions), `dl/dt/dd` (récapitulatif donneur → destinataire),
  `progress` natif (avancement des révélations), `small`, `em`, `strong`, `form`,
  `fieldset`, `dialog`… Les seuls `<span>` restants sont indispensables : une par lettre
  animée du lettrage, les textes réservés aux lecteurs d'écran (`sr-only`) et les formes
  purement décoratives (`aria-hidden`).
- Flèches et points de suspension décoratifs en `::before` / `::after` avec texte
  alternatif vide (`content: '→' / ''`) : rien de parasite n'est lu à voix haute.

## Fonctionnalités

- Validation : champ vide refusé, doublons refusés (casse **et** accents ignorés),
  ajout par `Entrée` ou bouton, message d'erreur annoncé aux lecteurs d'écran.
- Tirage bloqué sous 3 invités ; personne ne se tire lui-même.
- Parcours anti-spoiler : écran plein, carte à retourner, validation du tour.
- Récapitulatif organisateur protégé par une confirmation.
- « Refaire le tirage » confirme par un message (annoncé aux lecteurs d'écran) que
  chacun doit revoir sa carte.
- « Nouvelle partie » (écran de tirage et accueil) efface tout, après confirmation.
- Sauvegarde `localStorage` (liste, tirage, tours déjà révélés).
- `prefers-reduced-motion` respecté (`MotionConfig reducedMotion="user"` et boucles CSS
  coupées).

## Tests

`npm test` lance 19 tests Vitest sur la logique pure, sans navigateur :

- `lib/draw.test.js` : personne ne se tire soi-même (500 tirages de 3 à 12 invités),
  chacun donne et reçoit exactement un cadeau, refus sous 3 invités, filet de sécurité
  quand le hasard ne permute rien.
- `lib/guests.test.js` : champ vide, doublons (casse, accents, espaces), longueur max,
  mise en forme des prénoms.
- `state/santaReducer.test.js` : ajout, tirage, modification qui annule le tirage,
  révélation comptée une seule fois, nouveau tirage, nouvelle partie.

## Animations

- **Écran de chargement** entre les pages (`PageLoader`) : un aplat bordeaux monte, un
  cadeau rebondit sous la neige, puis l'aplat repart ; les écrans attendent sa sortie
  pour apparaître (`useScreenDelay`).
- **Accueil** : lettres qui tombent une à une, Père Noël qui arrive en se balançant et
  reste pendu au premier H, cadeau qui tombe sur le O, boules de sapin suspendues, neige,
  étincelles, tampon tournant (desktop).
- **Invités** : étiquettes qui tombent et s'envolent à la suppression (`layout`).
- **Tirage** : carte 3D recto/verso retournable à volonté, barre de progression animée,
  modales en feuille montante.
- Mobile : le filtre SVG « gouache » est retiré des grands éléments animés sur écran
  tactile (il était recalculé à chaque image et faisait saccader les animations).
