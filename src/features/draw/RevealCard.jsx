import { motion } from 'motion/react';
import { Cutout } from '../../components/graphics/Cutout';
import { Lettering } from '../../components/ui/Lettering';
import { SPRING_FLIP } from '../../data/motion';

/**
 * Carte recto/verso. Recto : le point d'interrogation. Verso : le destinataire.
 *
 * Chaque face est son propre <button> qui pivote (Motion, ressort) : le recto
 * part de 0° vers 180°, le verso de -180° vers 0°. La face cachée est `inert`
 * (ni focus, ni lecteur d'écran). Chaque clic retourne la carte dans un sens ou
 * dans l'autre ; `seen` garde le prénom monté une fois découvert (pas de
 * re-animation à chaque tour). Le prénom est en `fit` : il rétrécit / passe à
 * la ligne s'il est long.
 */
const FACE =
  'paper absolute inset-0 flex flex-col items-center overflow-hidden bg-surface backface-hidden';

export function RevealCard({ flipped, seen = flipped, receiverName, onFlip }) {
  return (
    <motion.figure
      className="relative mx-auto aspect-[3/4] w-full max-w-[19rem] [transform-style:preserve-3d] perspective-card md:max-w-[23rem]"
      initial={{ rotate: -3, y: 40, opacity: 0 }}
      animate={{ rotate: flipped ? 2 : -3, y: 0, opacity: 1 }}
      transition={SPRING_FLIP}
    >
      {/* Recto */}
      <motion.button
        type="button"
        onClick={onFlip}
        inert={flipped}
        aria-label="Retourner la carte"
        className={`${FACE} justify-between p-6 text-brand`}
        initial={false}
        animate={{ rotateY: flipped ? 180 : 0 }}
        whileTap={{ scale: 0.96 }}
        transition={SPRING_FLIP}
      >
        <small className="label">Top secret</small>
        <strong
          aria-hidden="true"
          className="lettering text-[10rem] leading-none md:text-[12rem]"
        >
          ?
        </strong>
        <small className="label text-ink-muted">Touchez pour retourner</small>
      </motion.button>

      {/* Verso */}
      <motion.button
        type="button"
        onClick={onFlip}
        inert={!flipped}
        aria-label={`Vous offrez un cadeau à ${receiverName}. Toucher pour cacher la carte`}
        className={`${FACE} paper-alt @container justify-center gap-5 px-5 py-6 text-center`}
        initial={false}
        animate={{ rotateY: flipped ? 0 : -180 }}
        whileTap={{ scale: 0.96 }}
        transition={SPRING_FLIP}
      >
        <small className="label text-ink-muted">Vous offrez un cadeau à</small>
        {seen && (
          <Lettering
            as="strong"
            lines={receiverName}
            fit
            wobble={0.7}
            delay={0.35}
            className="block w-full [--fit-max:5rem]"
          />
        )}
        <Cutout
          name="gift"
          className="w-20 text-accent"
          initial={{ scale: 0, rotate: -20 }}
          animate={flipped ? { scale: 1, rotate: 6 } : { scale: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 14, delay: 0.7 }}
        />
        <small className="label text-ink-muted">Touchez pour cacher</small>
      </motion.button>
    </motion.figure>
  );
}
