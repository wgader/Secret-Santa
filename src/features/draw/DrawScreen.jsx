import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { Cutout } from '../../components/graphics/Cutout';
import { Screen } from '../../components/layout/Screen';
import { Button } from '../../components/ui/Button';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { Lettering } from '../../components/ui/Lettering';
import { SPRING_SOFT } from '../../data/motion';
import { GiverList } from './GiverList';
import { RecapDialog } from './RecapDialog';
import { RevealDialog } from './RevealDialog';

/**
 * Écran 3 — Tirage & révélation (parcours anti-spoiler).
 * Une seule modale à la fois : `modal` vaut null, 'reveal', 'confirmRecap',
 * 'recap' ou 'confirmRedraw'.
 */
export function DrawScreen({
  guests,
  pairs,
  revealed,
  onReveal,
  onRedraw,
  onEditGuests,
}) {
  const [modal, setModal] = useState(null);
  const [giverId, setGiverId] = useState(null);

  const byId = (id) => guests.find((guest) => guest.id === id);
  const allDone = revealed.length === guests.length;
  const closeModal = () => setModal(null);

  const pickGiver = (id) => {
    setGiverId(id);
    setModal('reveal');
  };

  return (
    <Screen labelledBy="draw-title" className="gap-8 pb-10 md:gap-12">
      <header className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <span className="flex flex-col gap-5">
          <Lettering
            as="h1"
            lines={allDone ? ['Joyeux', 'Noël !'] : ['À qui', 'le tour ?']}
            className="text-[length:var(--text-title)] leading-[var(--text-huge--line-height)]"
            delay={0.5}
          />
        </span>

        <p className="lead max-w-[24rem] text-ink-muted">
          {allDone
            ? 'Tout le monde connaît son destinataire. Il ne reste plus qu’à emballer.'
            : 'Passez le téléphone. Chacun touche son prénom, découvre à qui il offre, puis referme.'}
        </p>
      </header>

      {/* Progression */}
      <section aria-label="Progression" className="flex items-center gap-4">
        <span className="font-display text-3xl text-brand">
          {revealed.length}/{guests.length}
        </span>
        <span className="relative h-[0.375rem] flex-1 overflow-hidden rounded-full bg-surface-sunken">
          <motion.span
            className="absolute inset-y-0 left-0 block rounded-full bg-brand"
            animate={{ width: `${(revealed.length / guests.length) * 100}%` }}
            transition={SPRING_SOFT}
          />
        </span>
        <AnimatePresence>
          {allDone && (
            <Cutout
              name="gift"
              className="w-12 text-accent"
              initial={{ y: -60, rotate: -30, opacity: 0 }}
              animate={{ y: 0, rotate: 8, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 380, damping: 12 }}
            />
          )}
        </AnimatePresence>
      </section>

      <section aria-label="Choisissez votre prénom">
        <GiverList guests={guests} revealed={revealed} onPick={pickGiver} />
      </section>

      <footer className="flex flex-col items-center gap-4 border-t border-line-soft pt-6 md:flex-row md:justify-between">
        <Button variant="link" onClick={() => setModal('confirmRecap')}>
          Voir le récapitulatif complet
        </Button>
        <span className="flex w-full flex-col gap-3 md:w-auto md:flex-row">
          <Button variant="ghost" onClick={onEditGuests} className="w-full md:w-auto">
            Modifier les invités
          </Button>
          <Button
            variant="ghost"
            onClick={() => setModal('confirmRedraw')}
            className="w-full md:w-auto"
          >
            Refaire le tirage
          </Button>
        </span>
      </footer>

      <AnimatePresence>
        {modal === 'reveal' && giverId && (
          <RevealDialog
            key="reveal"
            giver={byId(giverId)}
            receiver={byId(pairs[giverId])}
            onCancel={closeModal}
            onDone={(id) => {
              onReveal(id);
              closeModal();
            }}
          />
        )}

        {modal === 'confirmRecap' && (
          <ConfirmDialog
            key="confirmRecap"
            kicker="Attention aux spoilers"
            title="Êtes-vous sûr ?"
            confirmLabel="Oui, tout afficher"
            onConfirm={() => setModal('recap')}
            onClose={closeModal}
          >
            Toutes les paires vont s’afficher en clair. À n’utiliser que si quelqu’un a
            oublié — et loin des regards.
          </ConfirmDialog>
        )}

        {modal === 'recap' && (
          <RecapDialog key="recap" guests={guests} pairs={pairs} onClose={closeModal} />
        )}

        {modal === 'confirmRedraw' && (
          <ConfirmDialog
            key="confirmRedraw"
            kicker="Nouveau tirage"
            title="On rebat les cartes ?"
            confirmLabel="Refaire le tirage"
            onConfirm={() => {
              onRedraw();
              closeModal();
            }}
            onClose={closeModal}
          >
            Les associations actuelles seront perdues et chacun devra revoir son
            destinataire.
          </ConfirmDialog>
        )}
      </AnimatePresence>
    </Screen>
  );
}
