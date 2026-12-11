import { Lettering } from '../ui/Lettering';

/**
 * Pied de page en bas d'affiche : un « Joyeux Noël » géant, volontairement
 * rogné par le bord de l'écran, comme une affiche qui dépasse du cadre.
 */
export function SiteFooter() {
  return (
    <footer className="mt-auto overflow-hidden pt-16 md:pt-24">
      <p className="shell label flex flex-wrap justify-between gap-x-6 gap-y-1 text-ink-muted">
        <span>Santa Secret, maison fondée à Paris</span>
        <span>Noël 2026 · zéro spoiler</span>
      </p>
      <Lettering
        as="p"
        lines={['Joyeux', 'Noël']}
        trigger="inView"
        wobble={1.2}
        className="-mb-[0.32em] pt-3 text-center text-[clamp(5rem,22vw,20rem)] leading-[0.78]"
      />
    </footer>
  );
}
