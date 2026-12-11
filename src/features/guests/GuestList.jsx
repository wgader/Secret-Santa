import { AnimatePresence, motion } from 'motion/react';
import { Cutout } from '../../components/graphics/Cutout';
import { GuestTag } from './GuestTag';

/** Liste animée des invités, avec un état vide illustré. */
export function GuestList({ guests, onRemove }) {
  return (
    <section aria-label="Liste des invités" className="flex flex-col gap-4">
      <AnimatePresence mode="popLayout" initial={false}>
        {guests.length === 0 ? (
          <motion.figure
            key="empty"
            className="flex items-center gap-5 py-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
          >
            <Cutout
              name="tree"
              className="w-14 shrink-0 origin-bottom text-brand"
              animate={{ rotate: [-3, 3, -3] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            />
            <figcaption className="lead text-ink-muted">
              Personne sous le sapin pour l’instant. Commencez par vous&nbsp;?
            </figcaption>
          </motion.figure>
        ) : (
          <motion.ul
            key="list"
            layout
            className="flex flex-col gap-3 md:grid md:grid-cols-2"
          >
            <AnimatePresence mode="popLayout">
              {guests.map((guest, index) => (
                <GuestTag
                  key={guest.id}
                  guest={guest}
                  index={index}
                  onRemove={onRemove}
                />
              ))}
            </AnimatePresence>
          </motion.ul>
        )}
      </AnimatePresence>
    </section>
  );
}
