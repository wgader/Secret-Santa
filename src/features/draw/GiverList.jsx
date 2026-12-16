import { motion } from 'motion/react';
import { FitText } from '../../components/ui/FitText';
import { cx } from '../../lib/cx';
import { between, hashString, seededRandom } from '../../lib/random';

/**
 * Les prénoms des donneurs, en gros boutons. Ceux qui ont déjà vu leur
 * destinataire sont barrés mais restent cliquables (en cas d'oubli).
 */
export function GiverList({ guests, revealed, onPick, delay = 0.6 }) {
  return (
    <ul className="flex flex-col gap-3 md:grid md:grid-cols-2 lg:grid-cols-3">
      {guests.map((guest, index) => {
        const done = revealed.includes(guest.id);
        const rand = seededRandom(hashString(guest.id));

        return (
          <motion.li
            key={guest.id}
            initial={{ opacity: 0, y: 30, rotate: between(rand, -6, 6) }}
            animate={{ opacity: 1, y: 0, rotate: between(rand, -1.5, 1.5) }}
            transition={{
              type: 'spring',
              stiffness: 220,
              damping: 20,
              delay: delay + index * 0.07,
            }}
          >
            <motion.button
              type="button"
              onClick={() => onPick(guest.id)}
              className={cx(
                'paper group @container flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors',
                index % 2 && 'paper-alt',
                done ? 'bg-surface-sunken' : 'hover:bg-brand',
              )}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
              aria-label={
                done ? `${guest.name}, déjà révélé — revoir` : `Je suis ${guest.name}`
              }
            >
              <FitText
                as="strong"
                reserve="7rem"
                className={cx(
                  done
                    ? 'text-ink-faint line-through decoration-[0.2rem]'
                    : 'text-brand group-hover:text-ink-inverse',
                )}
              >
                {guest.name}
              </FitText>
              <small className="label shrink-0 text-ink-muted group-hover:text-ink-inverse">
                {done ? 'Déjà vu' : 'C’est moi'}
              </small>
            </motion.button>
          </motion.li>
        );
      })}
    </ul>
  );
}
