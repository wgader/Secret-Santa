import { motion } from 'motion/react';
import { Cutout } from '../../components/graphics/Cutout';
import { Lettering } from '../../components/ui/Lettering';
import { cx } from '../../lib/cx';

/** Les trois gestes du jeu, chacun en mini-affiche de vitrine. */
const POSTERS = [
  {
    word: 'Notez',
    text: 'Les prénoms de toute la tablée. Trois minimum, pas de doublon.',
    cutout: 'tree',
    surface: 'bg-brand text-ink-inverse',
    ink: 'text-ink-inverse',
    shape: 'text-accent',
  },
  {
    word: 'Tirez',
    text: 'Le hasard s’en charge. Personne ne peut se piocher soi-même.',
    cutout: 'gift',
    surface: 'bg-accent text-ink-inverse',
    ink: 'text-surface',
    shape: 'text-brand',
  },
  {
    word: 'Offrez',
    text: 'Chacun retourne sa carte en secret, puis passe le téléphone.',
    cutout: 'santa',
    surface: 'bg-brand-strong text-ink-inverse',
    ink: 'text-surface',
    shape: 'text-accent',
  },
];

export function Vitrine() {
  return (
    <section
      aria-labelledby="vitrine-title"
      className="flex flex-col gap-8 py-16 md:py-24"
    >
      <header className="shell flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <Lettering
          as="h2"
          lines={['En trois', 'gestes']}
          trigger="inView"
          className="text-[length:var(--text-title)] leading-[var(--text-title--line-height)]"
        />
        <p className="lead max-w-[22rem] text-ink-muted">
          Simple comme un paquet cadeau.
        </p>
      </header>

      {/* Mobile : carrousel natif à aimantation ; tablette+ : trois colonnes */}
      <motion.ol
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        className="scrollbar-none flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto overflow-y-hidden px-5 py-6 md:mx-auto md:grid md:w-full md:max-w-[80rem] md:grid-cols-3 md:gap-6 md:overflow-visible md:px-10 lg:px-14"
      >
        {POSTERS.map((poster, index) => (
          <motion.li
            key={poster.word}
            className="w-[78vw] max-w-[22rem] shrink-0 snap-start md:w-auto md:max-w-none"
            // Les cartes suivent l'apparition de la liste entière : celles hors
            // champ (carrousel mobile) sont déjà en place quand on fait défiler.
            variants={{
              hidden: { opacity: 0, y: 80, rotate: index % 2 ? 6 : -6 },
              visible: { opacity: 1, y: 0, rotate: index % 2 ? 1.5 : -1.5 },
            }}
            whileHover={{ rotate: 0, y: -8 }}
            transition={{
              type: 'spring',
              stiffness: 160,
              damping: 18,
              delay: index * 0.12,
            }}
          >
            <article
              className={cx(
                'relative flex aspect-[4/5] flex-col justify-between overflow-hidden [border-radius:var(--radius-cut)] grain p-6',
                index === 1 && '[border-radius:var(--radius-cut-alt)]',
                poster.surface,
              )}
            >
              <header className="@container w-full">
                <Lettering
                  as="h3"
                  lines={poster.word}
                  fit
                  trigger="inView"
                  delay={0.2 + index * 0.1}
                  className={cx('[--fit-max:7rem]', poster.ink)}
                />
              </header>

              <Cutout
                name={poster.cutout}
                className={cx(
                  'absolute right-[-6%] bottom-[-4%] w-[52%] origin-bottom',
                  poster.shape,
                )}
                animate={{ rotate: [-3, 3, -3] }}
                transition={{ duration: 5 + index, repeat: Infinity, ease: 'easeInOut' }}
              />

              <p className="relative max-w-[58%] font-semibold">{poster.text}</p>
            </article>
          </motion.li>
        ))}
      </motion.ol>
    </section>
  );
}
