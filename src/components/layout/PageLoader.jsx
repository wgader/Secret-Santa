import { AnimatePresence, motion } from 'motion/react';
import { EASE_OUT, LOADER } from '../../data/motion';
import { Cutout } from '../graphics/Cutout';
import { Snowfall, Sparkle } from '../graphics/Decor';

const TOTAL = LOADER.in + LOADER.hold + LOADER.out;
const at = (seconds) => seconds / TOTAL; // instant → fraction de la durée totale

/**
 * Écran de chargement entre deux pages, façon vitrine de grand magasin :
 * un aplat bordeaux monte, un cadeau rebondit sous la neige pendant que
 * l'ancien écran sort et que le nouveau se prépare, puis l'aplat repart vers
 * le haut. `trigger` change → l'écran repasse. Rien au premier affichage.
 *
 * Purement visuel (aria-hidden) : le vrai changement de contenu est annoncé
 * par le titre <h1> du nouvel écran.
 */
export function PageLoader({ trigger }) {
  return (
    <AnimatePresence initial={false}>
      <motion.figure
        key={trigger}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 m-0 grid place-items-center bg-brand grain text-ink-inverse"
        initial={{ clipPath: 'inset(100% 0 0 0)' }}
        animate={{
          clipPath: [
            'inset(100% 0 0 0)',
            'inset(0% 0 0 0)',
            'inset(0% 0 0 0)',
            'inset(0 0 100% 0)',
          ],
        }}
        transition={{
          duration: TOTAL,
          times: [0, at(LOADER.in), at(LOADER.in + LOADER.hold), 1],
          // une courbe par segment (entrée, pause, sortie)
          ease: [EASE_OUT, 'linear', EASE_OUT],
        }}
      >
        <Snowfall count={34} seed={trigger.length * 7} className="text-ink-inverse/40" />

        <motion.figcaption
          className="relative flex flex-col items-center gap-5"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: [40, 0, 0, -60], opacity: [0, 1, 1, 0] }}
          transition={{
            duration: TOTAL,
            times: [at(0.15), at(LOADER.in + 0.1), at(LOADER.in + LOADER.hold), 1],
            ease: ['easeOut', 'linear', 'easeIn'],
          }}
        >
          <Cutout name="gift" className="bob w-24 text-accent md:w-32" />
          <Sparkle className="-top-2 -left-8 size-6 text-ink-inverse" />
          <Sparkle className="top-6 -right-10 size-4 text-ink-inverse" delay={0.6} />
          <p className="loading-dots font-display text-3xl tracking-wide uppercase md:text-5xl">
            Ho ho ho
          </p>
        </motion.figcaption>
      </motion.figure>
    </AnimatePresence>
  );
}
