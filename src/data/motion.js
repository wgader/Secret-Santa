/** Courbes et ressorts partagés : toute l'appli bouge avec la même « main ». */
export const EASE_OUT = [0.22, 1, 0.36, 1];

export const SPRING_SOFT = { type: 'spring', stiffness: 260, damping: 22 };
export const SPRING_BOUNCY = { type: 'spring', stiffness: 420, damping: 16 };
export const SPRING_FLIP = { type: 'spring', stiffness: 140, damping: 18 };

/** Apparition éditoriale en cascade (texte, boutons). */
export const riseIn = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE_OUT, delay },
  }),
};

/**
 * Écran de chargement entre deux pages : il recouvre (in), reste affiché (hold)
 * le temps que l'ancien écran sorte et que le nouveau se monte, puis se retire (out).
 */
export const LOADER = { in: 0.45, hold: 0.85, out: 0.55 };

/** Délai d'entrée des écrans : au premier affichage / après un changement de page. */
export const SCREEN_DELAY = { first: 0.1, afterLoader: LOADER.in + LOADER.hold - 0.15 };
