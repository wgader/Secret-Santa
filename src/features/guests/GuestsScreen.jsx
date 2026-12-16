import { useAnimate } from 'motion/react';
import { useEffect } from 'react';
import { Screen } from '../../components/layout/Screen';
import { Button } from '../../components/ui/Button';
import { Lettering } from '../../components/ui/Lettering';
import { useScreenDelay } from '../../hooks/useScreenDelay';
import { missingGuests } from '../../lib/guests';
import { GuestForm } from './GuestForm';
import { GuestList } from './GuestList';

/** Écran 2 — Saisie des participants. */
export function GuestsScreen({ guests, onAdd, onRemove, onDraw, onBack }) {
  const missing = missingGuests(guests);
  const canDraw = missing === 0;
  const [statusRef, animateStatus] = useAnimate();
  const enterDelay = useScreenDelay();

  // Le message d'état reste le même élément (région aria-live stable) :
  // on rejoue seulement une petite apparition quand il change.
  useEffect(() => {
    animateStatus(statusRef.current, { opacity: [0, 1], y: [8, 0] }, { duration: 0.25 });
  }, [missing, animateStatus, statusRef]);

  return (
    <Screen
      labelledBy="guests-title"
      className="gap-8 pb-8 md:gap-12 lg:grid lg:grid-cols-2 lg:items-start lg:gap-16"
    >
      <header className="flex flex-col gap-5 lg:sticky lg:top-10">
        <Lettering
          as="h1"
          id="guests-title"
          lines={['Qui', 'en est ?']}
          className="text-[length:var(--text-huge)] leading-[var(--text-huge--line-height)] lg:text-[6.5rem]"
          delay={enterDelay + 0.1}
        />
        <p className="lead max-w-[26rem] text-ink-muted">
          Ajoutez chaque personne qui participe. Un prénom suffit, on s’occupe du reste.
        </p>
      </header>

      <section aria-label="Gestion des invités" className="flex flex-col gap-6">
        <GuestForm guests={guests} onAdd={onAdd} />
        <GuestList guests={guests} onRemove={onRemove} />

        {/* Barre d'action collée en bas sur mobile : le pouce tombe dessus */}
        <footer className="sticky bottom-0 -mx-5 mt-auto flex flex-col gap-3 bg-surface px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] md:static md:mx-0 md:flex-row md:items-center md:justify-between md:px-0">
          <p ref={statusRef} aria-live="polite" className="label text-ink-muted">
            {canDraw
              ? `${guests.length} invités, prêts pour le tirage.`
              : `Encore ${missing} invité${missing > 1 ? 's' : ''} pour lancer le tirage.`}
          </p>

          {/* <menu> : liste de commandes, ici les deux actions de l'écran */}
          <menu className="flex flex-col-reverse gap-3 md:flex-row">
            <li className="hidden md:block">
              <Button variant="ghost" onClick={onBack}>
                Retour
              </Button>
            </li>
            <li>
              <Button
                onClick={onDraw}
                disabled={!canDraw}
                className="w-full arrow-after md:w-auto"
              >
                Lancer le tirage
              </Button>
            </li>
          </menu>
        </footer>
      </section>
    </Screen>
  );
}
