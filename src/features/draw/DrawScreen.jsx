import { AnimatePresence, animate } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Cutout } from '../../components/graphics/Cutout';
import { Screen } from '../../components/layout/Screen';
import { Button } from '../../components/ui/Button';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { Lettering } from '../../components/ui/Lettering';
import { Notice } from '../../components/ui/Notice';
import { useScreenDelay } from '../../hooks/useScreenDelay';
import { GiverList } from './GiverList';
import { RecapDialog } from './RecapDialog';
import { RevealDialog } from './RevealDialog';

/**
 * Écran 3 — Tirage & révélation (parcours anti-spoiler).
 * Une seule modale à la fois : `modal` vaut null, 'reveal', 'confirmRecap',
 * 'recap', 'confirmRedraw' ou 'confirmReset'.
 */
export function DrawScreen({
  guests,
  pairs,
  revealed,
  onReveal,
  onRedraw,
  onEditGuests,
  onReset,
}) {
  const [modal, setModal] = useState(null);
  const [giverId, setGiverId] = useState(null);
  const [notice, setNotice] = useState(null);
  const clearNotice = useCallback(() => setNotice(null), []);
  const progressRef = useRef(null);
  const enterDelay = useScreenDelay();

  const byId = (id) => guests.find((guest) => guest.id === id);
  const allDone = revealed.length === guests.length;
  const closeModal = () => setModal(null);

  // <progress> natif (sémantique + accessible) ; sa valeur glisse jusqu'au
  // nouveau total plutôt que de sauter.
  useEffect(() => {
    const bar = progressRef.current;
    // Sans attribut value, une <progress> est « indéterminée » : on part de 0.
    const from = bar.hasAttribute('value') ? bar.value : 0;
    const controls = animate(from, revealed.length, {
      duration: 0.6,
      ease: 'easeOut',
      onUpdate: (value) => {
        bar.value = value;
      },
    });
    return () => controls.stop();
  }, [revealed.length]);

  const pickGiver = (id) => {
    setGiverId(id);
    setModal('reveal');
  };

  return (
    <Screen labelledBy="draw-title" className="gap-8 pb-10 md:gap-12">
      <header className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <Lettering
          as="h1"
          id="draw-title"
          lines={allDone ? ['Joyeux', 'Noël !'] : ['À qui', 'le tour ?']}
          className="text-[length:var(--text-title)] leading-[var(--text-huge--line-height)]"
          delay={enterDelay + 0.1}
        />

        <p className="lead max-w-[24rem] text-ink-muted">
          {allDone
            ? 'Tout le monde connaît son destinataire. Il ne reste plus qu’à emballer.'
            : 'Passez le téléphone. Chacun touche son prénom, découvre à qui il offre, puis referme.'}
        </p>
      </header>

      {/* Progression */}
      <section aria-labelledby="progress-label" className="flex items-center gap-4">
        <label
          id="progress-label"
          htmlFor="progress-bar"
          className="font-display text-3xl text-brand"
        >
          {revealed.length}/{guests.length}
          <small className="sr-only"> invités ont vu leur destinataire</small>
        </label>
        <progress
          ref={progressRef}
          id="progress-bar"
          className="progress flex-1"
          max={guests.length}
        />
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
        <GiverList
          guests={guests}
          revealed={revealed}
          onPick={pickGiver}
          delay={enterDelay + 0.2}
        />
      </section>

      <footer className="flex flex-col items-center gap-4 border-t border-line-soft pt-6 md:flex-row md:justify-between">
        <Button variant="link" onClick={() => setModal('confirmRecap')}>
          Voir le récapitulatif complet
        </Button>
        <menu className="flex w-full flex-col gap-3 md:w-auto md:flex-row">
          <li>
            <Button variant="ghost" onClick={onEditGuests} className="w-full md:w-auto">
              Modifier les invités
            </Button>
          </li>
          <li>
            <Button
              variant="ghost"
              onClick={() => setModal('confirmRedraw')}
              className="w-full md:w-auto"
            >
              Refaire le tirage
            </Button>
          </li>
          <li>
            <Button
              variant="ghost"
              onClick={() => setModal('confirmReset')}
              className="w-full md:w-auto"
            >
              Nouvelle partie
            </Button>
          </li>
        </menu>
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
              setNotice('Nouveau tirage effectué : chacun doit revoir sa carte.');
            }}
            onClose={closeModal}
          >
            Les associations actuelles seront perdues et chacun devra revoir son
            destinataire.
          </ConfirmDialog>
        )}

        {modal === 'confirmReset' && (
          <ConfirmDialog
            key="confirmReset"
            kicker="Nouvelle partie"
            title="On repart de zéro ?"
            confirmLabel="Tout effacer"
            onConfirm={() => {
              closeModal();
              onReset();
            }}
            onClose={closeModal}
          >
            La liste des invités et le tirage seront effacés de ce téléphone.
          </ConfirmDialog>
        )}
      </AnimatePresence>

      <Notice message={notice} onDone={clearNotice} />
    </Screen>
  );
}
