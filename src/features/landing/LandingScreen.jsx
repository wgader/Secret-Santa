import { motion } from 'motion/react';
import { Screen } from '../../components/layout/Screen';
import { Button } from '../../components/ui/Button';
import { riseIn } from '../../data/motion';
import { HeroPoster } from './HeroPoster';
import { Hush } from './Hush';
import { Vitrine } from './Vitrine';

/** Écran 1 — Accueil : l'affiche, la vitrine des trois gestes, le bandeau « Chut ! ». */
export function LandingScreen({ hasSession, onStart }) {
  const ctaLabel = hasSession ? 'Reprendre la partie' : 'Organiser le tirage';

  return (
    <Screen contained={false}>
      <section
        aria-label="Santa Secret"
        className="shell flex flex-col gap-10 pt-2 lg:grid lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16"
      >
        <HeroPoster />

        <span className="flex flex-col gap-8">
          <motion.p
            className="lead text-[1.75rem] md:text-[2.5rem]"
            variants={riseIn}
            initial="hidden"
            animate="visible"
            custom={1}
          >
            Le Père Noël secret, tiré au sort entre vous{' '}
            <span className="text-brand">sur un seul téléphone.</span>
          </motion.p>

          <motion.p
            className="flex flex-col gap-3 md:flex-row md:items-center md:gap-5"
            variants={riseIn}
            initial="hidden"
            animate="visible"
            custom={1.15}
          >
            <Button
              onClick={onStart}
              className="min-h-16 w-full text-xl md:w-auto md:px-10"
            >
              {ctaLabel}
            </Button>
            <span className="label text-center text-ink-muted md:text-left">
              Trois invités minimum
            </span>
          </motion.p>
        </span>
      </section>

      <Vitrine />
      <Hush ctaLabel={ctaLabel} onStart={onStart} />
    </Screen>
  );
}
