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
      aria-labelledby="hush-title"
      className="shell relative isolate flex flex-col gap-8 py-20 md:grid md:grid-cols-[1.3fr_1fr] md:grid-rows-[1fr_auto] md:items-end md:py-28"
    >
      {/* Aplat décoratif (seul span : purement graphique, masqué aux lecteurs
          d'écran). Il déborde de la grille pour couvrir toute la largeur. */}
      <motion.span
        aria-hidden="true"
        className="no-filter-touch absolute inset-x-[calc(50%-54vw)] inset-y-0 -z-10 block bg-brand grain [filter:url(#cutout)]"
        initial={{ rotate: 0, scaleY: 0.6, opacity: 0 }}
        whileInView={{ rotate: -2.5, scaleY: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ type: 'spring', stiffness: 120, damping: 16 }}
      />

      {/* <header> sert aussi de conteneur de référence pour le titre « fit » */}
      <header className="@container w-full md:row-span-2">
        <Lettering
          as="h2"
          id="hush-title"
          lines={['Chut!']}
          fit
          trigger="inView"
          wobble={1.4}
          className="text-ink-inverse [--fit-max:16rem]"
        />
      </header>

      <p className="lead text-ink-inverse">
        Personne ne voit le tirage. Pas même l’organisateur. Chacun découvre son nom seul,
        carte retournée, puis la referme.
      </p>
      <Button
        variant="inverse"
        onClick={onStart}
        className="w-full md:col-start-2 md:w-auto md:justify-self-start"
      >
        {ctaLabel}
      </Button>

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
