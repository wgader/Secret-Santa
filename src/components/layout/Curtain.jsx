import { AnimatePresence, motion } from 'motion/react';
import { EASE_OUT } from '../../data/motion';

/**
 * Rideau de vitrine : un aplat bordeaux balaie l'écran à chaque changement
 * d'étape, comme un changement de vitrine de grand magasin.
 * `trigger` change → le rideau repasse.
 */
export function Curtain({ trigger }) {
  return (
    <AnimatePresence initial={false}>
      <motion.span
        key={trigger}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 block bg-brand grain"
        initial={{ clipPath: 'inset(100% 0 0 0)' }}
        animate={{
          clipPath: ['inset(100% 0 0 0)', 'inset(0% 0 0 0)', 'inset(0 0 100% 0)'],
        }}
        transition={{ duration: 1, times: [0, 0.45, 1], ease: EASE_OUT }}
      />
    </AnimatePresence>
  );
}
