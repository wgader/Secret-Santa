import { motion } from 'motion/react';
import { Cutout } from '../../components/graphics/Cutout';
import { Button } from '../../components/ui/Button';
import { Lettering } from '../../components/ui/Lettering';

/**
 * Bandeau « CHUT ! » : un grand aplat bordeaux découpé au ciseau
 * (filtre #cutout sur le fond seulement), posé de travers sur la page.
 */
export function Hush({ ctaLabel, onStart }) {
  return (
    <section
      aria-label="Un tirage sans spoiler"
      className="relative isolate py-20 md:py-28"
    >
      <motion.span
        aria-hidden="true"
        className="absolute inset-x-[-4%] inset-y-0 -z-10 block bg-brand grain [filter:url(#cutout)]"
        initial={{ rotate: 0, scaleY: 0.6, opacity: 0 }}
        whileInView={{ rotate: -2.5, scaleY: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ type: 'spring', stiffness: 120, damping: 16 }}
      />

      <span className="shell relative flex flex-col gap-8 md:grid md:grid-cols-[1.3fr_1fr] md:items-end">
        <span className="@container w-full">
          <Lettering
            as="h2"
            lines={['Chut!']}
            fit
            trigger="inView"
            wobble={1.4}
            className="text-ink-inverse [--fit-max:16rem]"
          />
        </span>

        <span className="flex flex-col gap-6">
          <p className="lead text-ink-inverse">
            Personne ne voit le tirage. Pas même l’organisateur. Chacun découvre son nom
            seul, carte retournée, puis la referme.
          </p>
          <Button
            variant="inverse"
            onClick={onStart}
            className="w-full md:w-auto md:self-start"
          >
            {ctaLabel}
          </Button>
        </span>
      </span>

      <Cutout
        name="santa"
        className="absolute -top-14 right-[6%] w-28 text-accent md:-top-20 md:w-40"
        initial={{ y: 60, rotate: 20, opacity: 0 }}
        whileInView={{ y: 0, rotate: -8, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', stiffness: 200, damping: 12, delay: 0.4 }}
      />
    </section>
  );
}
