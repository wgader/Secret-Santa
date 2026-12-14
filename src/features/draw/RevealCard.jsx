import { motion } from 'motion/react';
import { Cutout } from '../../components/graphics/Cutout';
import { Lettering } from '../../components/ui/Lettering';
import { SPRING_FLIP } from '../../data/motion';

/**
 * Carte recto/verso. Recto : le point d'interrogation. Verso : le destinataire.
 * La rotation 3D est pilotée par Motion (ressort), pas par une transition CSS.
 * Chaque clic retourne la carte dans un sens ou dans l'autre ; `seen` garde
 * le prénom monté une fois découvert (pas de re-animation à chaque tour).
 * Le prénom est en `fit` : il rétrécit / passe à la ligne s'il est long.
 */
export function RevealCard({ flipped, seen = flipped, receiverName, onFlip }) {
  return (
    <figure className="mx-auto aspect-[3/4] w-full max-w-[19rem] perspective-card md:max-w-[23rem]">
      <motion.button
        type="button"
        onClick={onFlip}
        aria-pressed={flipped}
        aria-label={
          flipped
            ? `Vous offrez un cadeau à ${receiverName}. Toucher pour cacher la carte`
            : 'Retourner la carte'
        }
        className="relative block size-full [transform-style:preserve-3d]"
        initial={{ rotateY: 0, rotate: -3, y: 40, opacity: 0 }}
        animate={{
          rotateY: flipped ? 180 : 0,
          rotate: flipped ? 2 : -3,
          y: 0,
          opacity: 1,
        }}
        whileTap={{ scale: 0.96 }}
        transition={SPRING_FLIP}
      >
        {/* Recto */}
        <span className="paper absolute inset-0 flex flex-col items-center justify-between overflow-hidden bg-surface p-6 text-brand backface-hidden">
          <span className="label">Top secret</span>
          <span className="lettering text-[10rem] leading-none md:text-[12rem]">?</span>
          <span className="label text-ink-muted">Touchez pour retourner</span>
        </span>

        {/* Verso */}
        <span className="paper paper-alt absolute inset-0 flex [transform:rotateY(180deg)] flex-col items-center justify-center gap-5 overflow-hidden bg-surface px-5 py-6 text-center backface-hidden">
          <span className="label text-ink-muted">Vous offrez un cadeau à</span>
          <span className="@container w-full">
            {seen && (
              <Lettering
                as="span"
                lines={receiverName}
                fit
                wobble={0.7}
                delay={0.35}
                className="block [--fit-max:5rem]"
              />
            )}
          </span>
          <Cutout
            name="gift"
            className="w-20 text-accent"
            initial={{ scale: 0, rotate: -20 }}
            animate={flipped ? { scale: 1, rotate: 6 } : { scale: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 14, delay: 0.7 }}
          />
          <span className="label text-ink-muted">Touchez pour cacher</span>
        </span>
      </motion.button>
    </figure>
  );
}
