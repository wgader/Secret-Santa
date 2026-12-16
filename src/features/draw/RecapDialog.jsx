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

      {/* Liste de définitions : le donneur (dt) → son destinataire (dd).
          La <dl> est le conteneur de largeur des prénoms (2 par ligne). */}
      <dl className="@container mt-6 grid max-h-[50dvh] grid-cols-2 overflow-y-auto border-t-[0.1875rem] border-line">
        {guests.map((guest, index) => {
          const appear = {
            initial: { opacity: 0, x: -12 },
            animate: { opacity: 1, x: 0 },
            transition: { delay: 0.3 + index * 0.05 },
          };
          return [
            <FitText
              key={`${guest.id}-giver`}
              as={motion.dt}
              max="1.5rem"
              share={2}
              reserve="3rem"
              className="border-b border-line-soft py-3 text-brand"
              {...appear}
            >
              {guest.name}
            </FitText>,
            <FitText
              key={`${guest.id}-receiver`}
              as={motion.dd}
              max="1.5rem"
              share={2}
              reserve="3rem"
              className="flex items-center justify-between gap-3 border-b border-line-soft py-3 text-right arrow-before text-accent"
              {...appear}
            >
              {nameOf(pairs[guest.id])}
            </FitText>,
          ];
        })}
      </dl>

      <footer className="mt-8">
        <Button onClick={onClose} className="w-full">
          Refermer
        </Button>
      </footer>
    </Dialog>
  );
}
