import { motion } from 'motion/react';
import { SPRING_BOUNCY } from '../../data/motion';
import { cx } from '../../lib/cx';
import { STEPS } from '../../state/santaReducer';

const STEP_LABELS = { landing: 'Accueil', guests: 'Invités', draw: 'Tirage' };
const HO = ['Ho', 'Ho', 'Ho!'];

/**
 * En-tête : un sticker « Santa Secret » collé de travers, et la progression
 * racontée en « HO HO HO! » — chaque étape franchie allume un HO.
 */
export function SiteHeader({ step, onHome }) {
  const current = STEPS.indexOf(step);

  return (
    <header className="shell flex items-center justify-between gap-4 pt-[max(1rem,env(safe-area-inset-top))] pb-2 md:pt-6">
      <motion.button
        type="button"
        onClick={onHome}
        aria-label="Santa Secret, revenir à l’accueil"
        className="flex flex-col items-start [border-radius:var(--radius-cut)] bg-brand px-3 pt-2 pb-1.5 text-ink-inverse [filter:url(#cutout-soft)] md:px-4"
        initial={{ y: -80, rotate: -20 }}
        animate={{ y: 0, rotate: -4 }}
        whileHover={{ rotate: 3, scale: 1.05 }}
        whileTap={{ scale: 0.92 }}
        transition={SPRING_BOUNCY}
      >
        <span className="font-display text-xl leading-[0.85] uppercase md:text-2xl">
          Santa
        </span>
        <span className="font-display text-xl leading-[0.85] text-ink-faint uppercase md:text-2xl">
          Secret
        </span>
      </motion.button>

      <nav aria-label="Étapes">
        <ol className="flex items-baseline gap-1.5 md:gap-2.5">
          {HO.map((word, index) => {
            const reached = index <= current;
            return (
              <li
                key={word + index}
                aria-current={index === current ? 'step' : undefined}
                className="lettering text-2xl leading-none md:text-4xl"
              >
                <span className="sr-only">
                  Étape {index + 1} : {STEP_LABELS[STEPS[index]]}
                </span>
                <motion.span
                  // la clé change quand l'étape est atteinte → le HO resaute
                  key={reached ? 'on' : 'off'}
                  aria-hidden="true"
                  className={cx(
                    'inline-block',
                    reached ? 'text-brand' : 'text-ink-faint',
                  )}
                  initial={reached ? { y: -14, rotate: -12, scale: 0.6 } : false}
                  animate={{ y: 0, rotate: index % 2 ? 4 : -3, scale: 1 }}
                  transition={{ ...SPRING_BOUNCY, delay: 0.3 + index * 0.08 }}
                >
                  {word}
                </motion.span>
              </li>
            );
          })}
        </ol>
      </nav>
    </header>
  );
}
