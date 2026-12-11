import { Cutout } from '../../components/graphics/Cutout';
import { Lettering } from '../../components/ui/Lettering';
import { SPRING_SOFT } from '../../data/motion';

/**
 * L'affiche « HO HO HO! » : lettres déformées empilées, un Père Noël
 * suspendu au premier H et un cadeau posé sur le O — comme une vitrine.
 */
export function HeroPoster() {
  return (
    <figure className="relative mx-auto w-fit pt-[14vw] md:pt-28 lg:pt-24">
      <Lettering
        as="h1"
        lines={['Ho', 'Ho', 'Ho!']}
        className="text-[length:var(--text-mega)] leading-[var(--text-mega--line-height)] tracking-[-0.03em] lg:text-[min(18rem,29dvh)]"
        lineClassName="even:pl-[0.28em]"
        wobble={1.3}
        delay={0.3}
      />

      {/* Le Père Noël arrive en se balançant, puis oscille doucement accroché au H */}
      <Cutout
        name="santa"
        className="absolute top-0 left-[4%] w-[30%] origin-top text-brand"
        initial={{ y: '-120%', rotate: -30, opacity: 0 }}
        animate={{ y: '8%', rotate: [-30, 12, -6, 3, 0], opacity: 1 }}
        transition={{ delay: 1, duration: 1.6, ease: 'easeOut' }}
      />

      {/* Le cadeau tombe sur le O avec un petit rebond */}
      <Cutout
        name="gift"
        className="absolute top-[4.5%] right-[4%] w-[24%] text-accent"
        initial={{ y: '-200%', rotate: 25 }}
        animate={{ y: 0, rotate: 8 }}
        transition={{ ...SPRING_SOFT, delay: 1.35 }}
        whileTap={{ rotate: -8, scale: 0.92 }}
      />
    </figure>
  );
}
