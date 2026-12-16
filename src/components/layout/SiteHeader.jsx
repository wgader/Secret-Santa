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
        className="block [border-radius:var(--radius-cut)] bg-brand px-3 pt-2 pb-1.5 text-left font-display text-xl leading-[0.85] text-ink-faint uppercase [filter:url(#cutout-soft)] first-line:text-ink-inverse md:px-4 md:text-2xl"
        initial={{ y: -80, rotate: -20 }}
        animate={{ y: 0, rotate: -4 }}
        whileHover={{ rotate: 3, scale: 1.05 }}
        whileTap={{ scale: 0.92 }}
        transition={SPRING_BOUNCY}
      >
        Santa
        <br />
        Secret
      </motion.button>

      <nav aria-label="Étapes">
        <ol className="flex items-baseline gap-1.5 md:gap-2.5">
          {HO.map((word, index) => {
            const reached = index <= current;
            return (
              <motion.li
                // la clé change quand l'étape est atteinte → le HO resaute
                key={`${word}-${index}-${reached ? 'on' : 'off'}`}
                aria-current={index === current ? 'step' : undefined}
                className={cx(
                  'lettering inline-block text-2xl leading-none md:text-4xl',
                  reached ? 'text-brand' : 'text-ink-faint',
                )}
                initial={reached ? { y: -14, rotate: -12, scale: 0.6 } : false}
                animate={{ y: 0, rotate: index % 2 ? 4 : -3, scale: 1 }}
                transition={{ ...SPRING_BOUNCY, delay: 0.3 + index * 0.08 }}
              >
                {/* seul span gardé : le libellé lu par les lecteurs d'écran */}
                <span className="sr-only">
                  Étape {index + 1} ({STEP_LABELS[STEPS[index]]}) :{' '}
                </span>
                {word}
              </motion.li>
            );
          })}
        </ol>
      </nav>
    </header>
  );
}
