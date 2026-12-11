import { motion } from 'motion/react';
import { Button } from '../../components/ui/Button';
import { Dialog } from '../../components/ui/Dialog';
import { FitText } from '../../components/ui/FitText';

/** Vue organisateur : toutes les paires (accessible seulement après confirmation). */
export function RecapDialog({ guests, pairs, onClose }) {
  const nameOf = (id) => guests.find((guest) => guest.id === id)?.name ?? '—';

  return (
    <Dialog onClose={onClose} labelledBy="recap-title">
      <header className="flex flex-col gap-3">
        <p className="label text-accent">Vue organisateur</p>
        <h2
          id="recap-title"
          className="lettering text-[2.75rem] leading-[0.9] md:text-[3.5rem]"
        >
          Qui gâte qui
        </h2>
      </header>

      <ol className="mt-6 max-h-[50dvh] overflow-y-auto border-t-[0.1875rem] border-line">
        {guests.map((guest, index) => (
          <motion.li
            key={guest.id}
            className="flex items-center gap-3 border-b border-line-soft py-3"
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + index * 0.05 }}
          >
            <FitText max="1.5rem" className="text-brand">
              {guest.name}
            </FitText>
            <span aria-hidden="true" className="font-display text-xl text-ink-faint">
              →
            </span>
            <span className="sr-only">offre à</span>
            <FitText max="1.5rem" className="text-right text-accent">
              {nameOf(pairs[guest.id])}
            </FitText>
          </motion.li>
        ))}
      </ol>

      <footer className="mt-8">
        <Button onClick={onClose} className="w-full">
          Refermer
        </Button>
      </footer>
    </Dialog>
  );
}
