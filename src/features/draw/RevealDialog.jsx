import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { Button } from '../../components/ui/Button';
import { Dialog } from '../../components/ui/Dialog';
import { Lettering } from '../../components/ui/Lettering';
import { riseIn } from '../../data/motion';
import { RevealCard } from './RevealCard';

/**
 * Écran de révélation, en plein écran pour que rien d'autre ne soit visible.
 * 1. On vérifie qu'on est la bonne personne  2. On retourne la carte
 * 3. On referme : le tour est validé, on passe le téléphone.
 */
export function RevealDialog({ giver, receiver, onDone, onCancel }) {
  const [flipped, setFlipped] = useState(false);
  // Vu au moins une fois : la carte peut ensuite être retournée à volonté.
  const [seen, setSeen] = useState(false);

  // Fermer après avoir vu = tour validé ; fermer avant = simple annulation.
  const close = () => (seen ? onDone(giver.id) : onCancel());

  return (
    <Dialog
      variant="fullscreen"
      onClose={close}
      labelledBy="reveal-title"
      className="overflow-y-auto bg-brand grain text-ink-inverse"
    >
      <section className="shell flex min-h-full flex-col justify-between gap-8 pt-[max(1.5rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] md:py-10">
        <header className="flex items-start justify-between gap-4">
          <span className="flex min-w-0 flex-1 flex-col gap-2">
            <span className="label text-ink-faint">Au tour de</span>
            <span className="@container w-full max-w-[28rem]">
              <Lettering
                as="h2"
                lines={giver.name}
                fit
                wobble={0.8}
                className="text-ink-inverse [--fit-max:3.5rem]"
              />
            </span>
            <span id="reveal-title" className="sr-only">
              Révélation pour {giver.name}
            </span>
          </span>
          {!seen && (
            <Button
              variant="link"
              onClick={close}
              className="shrink-0 text-ink-inverse hover:text-ink-faint"
            >
              Pas moi
            </Button>
          )}
        </header>

        <RevealCard
          flipped={flipped}
          seen={seen}
          receiverName={receiver.name}
          onFlip={() => {
            setFlipped((value) => !value);
            setSeen(true);
          }}
        />

        <footer className="flex flex-col items-center gap-4 text-center">
          <AnimatePresence mode="wait" initial={false}>
            {seen ? (
              <motion.span
                key="after"
                className="flex w-full flex-col items-center gap-4"
                variants={riseIn}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0 }}
                custom={0.9}
              >
                <p className="max-w-[22rem] text-ink-faint">
                  Gardez-le pour vous, refermez, puis passez le téléphone.
                </p>
                <Button variant="inverse" onClick={close} className="w-full md:w-auto">
                  C’est noté, je referme
                </Button>
              </motion.span>
            ) : (
              <motion.p
                key="before"
                className="max-w-[22rem] text-ink-faint"
                exit={{ opacity: 0 }}
              >
                Personne ne regarde par-dessus votre épaule&nbsp;? Alors retournez la
                carte.
              </motion.p>
            )}
          </AnimatePresence>
        </footer>
      </section>
    </Dialog>
  );
}
