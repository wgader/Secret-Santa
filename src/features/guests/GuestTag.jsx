import { motion } from 'motion/react';
import { SPRING_SOFT } from '../../data/motion';
import { FitText } from '../../components/ui/FitText';
import { cx } from '../../lib/cx';
import { hashString, seededRandom, between } from '../../lib/random';

/**
 * Étiquette d'un invité, comme un morceau de papier épinglé de travers.
 * Entre en tombant, sort en s'envolant ; `layout` fait glisser les voisins.
 */
// React 19 : `ref` est une prop classique (nécessaire pour AnimatePresence popLayout).
export function GuestTag({ guest, index, onRemove, ref }) {
  const rand = seededRandom(hashString(guest.id));
  const tilt = between(rand, -3, 3);

  return (
    <motion.li
      ref={ref}
      layout
      className={cx(
        'paper @container flex items-center justify-between gap-3 py-3 pr-2 pl-5',
        index % 2 && 'paper-alt',
      )}
      initial={{ opacity: 0, y: -30, rotate: tilt * 4, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, rotate: tilt, scale: 1 }}
      exit={{ opacity: 0, x: 60, rotate: 14, scale: 0.8, transition: { duration: 0.3 } }}
      transition={SPRING_SOFT}
    >
      {/* 3.5rem réservés au bouton « retirer » à droite */}
      <FitText max="1.875rem" reserve="3.5rem" className="text-brand">
        {guest.name}
      </FitText>

      <motion.button
        type="button"
        onClick={() => onRemove(guest.id)}
        aria-label={`Retirer ${guest.name}`}
        className="grid size-11 shrink-0 place-items-center rounded-full text-ink-muted transition-colors hover:bg-brand hover:text-ink-inverse"
        whileTap={{ scale: 0.85, rotate: 90 }}
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5">
          <path
            d="M6 6l12 12M18 6 6 18"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      </motion.button>
    </motion.li>
  );
}
