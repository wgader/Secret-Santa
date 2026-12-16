import { Cutout } from '../../components/graphics/Cutout';
import { Lettering } from '../../components/ui/Lettering';
import { SPRING_SOFT } from '../../data/motion';

/**
 * L'affiche « HO HO HO! » : lettres déformées empilées, un Père Noël
 * suspendu au premier H et un cadeau posé sur le O — comme une vitrine.
 *
 * La taille du lettrage est portée par la <figure> : le Père Noël et le cadeau
 * sont placés en `em`, donc ils restent collés aux lettres à toutes les tailles.
 * Repères : le haut des lettres de la 1re ligne est à ~0.42em du haut.
 */
export function HeroPoster({ delay = 0 }) {
  return (
    <figure className="relative mx-auto w-fit pt-[0.4em] text-[length:var(--text-mega)] leading-[var(--text-mega--line-height)] tracking-[-0.03em] lg:row-span-4 lg:self-center lg:text-[min(18rem,29dvh)]">
      <Lettering
        as="h1"
        lines={['Ho', 'Ho', 'Ho!']}
        lineClassName="even:pl-[0.28em]"
        wobble={1.3}
        delay={delay + 0.2}
      />

      {/* Le Père Noël (retourné) agrippe le haut de la jambe droite du H et se
          balance, pendu devant la lettre. Pivot = ses mains. */}
      <Cutout
        name="santa"
        className="absolute top-[0.34em] left-[0.37em] w-[0.52em] origin-[35%_4%] -scale-x-100 text-accent"
        initial={{ y: '-160%', rotate: 40, opacity: 0 }}
        animate={{ y: 0, rotate: [40, -16, 9, -4, 0], opacity: 1 }}
        transition={{ delay: delay + 0.9, duration: 1.8, ease: 'easeOut' }}
      />

      {/* Le cadeau tombe sur le O avec un petit rebond */}
      <Cutout
        name="gift"
        className="absolute top-[0.03em] right-[4%] w-[0.42em] text-accent"
        initial={{ y: '-200%', rotate: 25 }}
        animate={{ y: 0, rotate: 8 }}
        transition={{ ...SPRING_SOFT, delay: delay + 1.25 }}
        whileTap={{ rotate: -8, scale: 0.92 }}
      />
    </figure>
  );
}
