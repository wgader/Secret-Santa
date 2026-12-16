import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { Screen } from '../../components/layout/Screen';
import { Button } from '../../components/ui/Button';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { Bauble, Snowfall, Sparkle, Stamp } from '../../components/graphics/Decor';
import { riseIn } from '../../data/motion';
import { useScreenDelay } from '../../hooks/useScreenDelay';
import { HeroPoster } from './HeroPoster';
import { Hush } from './Hush';
import { Vitrine } from './Vitrine';

/** Écran 1 — Accueil : l'affiche, la vitrine des trois gestes, le bandeau « Chut ! ». */
export function LandingScreen({ hasSession, onStart, onReset }) {
  const ctaLabel = hasSession ? 'Reprendre la partie' : 'Organiser le tirage';
  const delay = useScreenDelay();
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <Screen contained={false}>
      <section
        aria-label="Santa Secret"
        className="shell relative isolate flex flex-col gap-8 pt-2 lg:grid lg:grid-cols-[1.1fr_1fr] lg:grid-rows-[1fr_auto_auto_1fr] lg:gap-x-16"
      >
        {/* Décor de vitrine : neige, boules suspendues, étincelles */}
        <Snowfall className="-z-10 text-brand/25" />
        <Bauble length={46} size={26} className="top-0 right-[6%] md:right-[10%]" />
        <Bauble
          length={88}
          size={34}
          tone="text-brand"
          delay={0.35}
          className="top-0 right-[20%] hidden md:block lg:right-[34%]"
        />
        <Bauble
          length={30}
          size={20}
          delay={0.7}
          className="top-0 right-[30%] md:hidden"
        />

        <HeroPoster delay={delay} />

        <motion.p
          className="lead text-[1.75rem] md:text-[2.5rem] lg:col-start-2 lg:row-start-2"
          variants={riseIn}
          initial="hidden"
          animate="visible"
          custom={delay + 0.9}
        >
          Le Père Noël secret, tiré au sort entre vous{' '}
          <em className="text-brand not-italic">sur un seul téléphone.</em>
        </motion.p>

        <motion.p
          className="flex flex-col gap-3 md:flex-row md:items-center md:gap-5 lg:col-start-2 lg:row-start-3"
          variants={riseIn}
          initial="hidden"
          animate="visible"
          custom={delay + 1.05}
        >
          <Button
            onClick={onStart}
            className="min-h-16 w-full text-xl md:w-auto md:px-10"
          >
            {ctaLabel}
          </Button>
          {hasSession ? (
            <Button
              variant="link"
              onClick={() => setConfirmReset(true)}
              className="self-center md:self-auto"
            >
              Nouvelle partie
            </Button>
          ) : (
            <small className="label text-center text-ink-muted md:text-left">
              Trois invités minimum
            </small>
          )}
        </motion.p>

        <Sparkle className="bottom-[34%] left-[3%] size-5 text-accent lg:bottom-[18%]" />
        <Sparkle className="top-[40%] right-[4%] size-3 text-brand" delay={0.9} />
        <Sparkle
          className="right-[38%] bottom-[2%] size-4 text-accent lg:right-[8%]"
          delay={1.5}
        />
        <Stamp
          text="Tirage secret • zéro spoiler • Noël 2026 •"
          className="right-0 bottom-[22%] hidden w-24 text-accent md:block md:w-32 lg:right-[2%] lg:bottom-[12%] lg:w-36"
        />
      </section>

      <Vitrine />
      <Hush ctaLabel={ctaLabel} onStart={onStart} />

      <AnimatePresence>
        {confirmReset && (
          <ConfirmDialog
            kicker="Nouvelle partie"
            title="On repart de zéro ?"
            confirmLabel="Tout effacer"
            onConfirm={() => {
              setConfirmReset(false);
              onReset();
            }}
            onClose={() => setConfirmReset(false)}
          >
            La liste des invités et le tirage en cours seront effacés de ce téléphone.
          </ConfirmDialog>
        )}
      </AnimatePresence>
    </Screen>
  );
}
