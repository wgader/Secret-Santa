import { motion } from 'motion/react';
import { Fragment, useMemo } from 'react';
import { SPRING_BOUNCY } from '../../data/motion';
import { cx } from '../../lib/cx';
import { between, hashString, seededRandom } from '../../lib/random';

/** Coupe un texte long aux espaces / tirets pour l'afficher sur plusieurs lignes. */
const splitLong = (text, maxChars) => {
  if (text.length <= maxChars) return [text];
  // Un mot plus long que la ligne est coupé en morceaux égaux, avec un tiret.
  const words = text.split(/(?<=[\s-])/).flatMap((word) => {
    if (word.trim().length <= maxChars) return [word];
    const parts = Math.ceil(word.length / maxChars);
    const size = Math.ceil(word.length / parts);
    return Array.from({ length: parts }, (_, i) => {
      const chunk = word.slice(i * size, (i + 1) * size);
      return i < parts - 1 ? `${chunk}-` : chunk;
    });
  });
  return words.reduce(
    (lines, word) => {
      const last = lines.at(-1);
      if ((last + word).trim().length > maxChars && last) lines.push(word.trim());
      else lines[lines.length - 1] = last + word;
      return lines;
    },
    [''],
  );
};

/**
 * Titre « déformé » façon affiche gouache : chaque lettre reçoit sa propre
 * rotation / étirement (stables grâce au hasard seedé), tombe en place avec
 * un ressort, et se tasse quand on la touche.
 *
 * Les <span> sont ici indispensables : une par lettre (animée seule) et une
 * par ligne, toutes masquées aux lecteurs d'écran (le texte est lu via aria-label).
 *
 * @param {'h1'|'h2'|'h3'|'p'|'strong'} as balise sémantique rendue
 * @param {string|string[]} lines           une ligne par entrée du tableau
 * @param {number} wobble                   intensité de la déformation (0 → 1.5)
 * @param {boolean} fit                     taille calculée selon la largeur du
 *                                          parent (@container) : jamais de débordement
 * @param {'mount'|'inView'} trigger        anime au montage ou à l'arrivée à l'écran
 */
export function Lettering({
  as: Tag = 'h1',
  id,
  lines,
  wobble = 1,
  delay = 0,
  fit = false,
  trigger = 'mount',
  className,
  lineClassName,
}) {
  const source = Array.isArray(lines) ? lines : fit ? splitLong(lines, 12) : [lines];
  const label = Array.isArray(lines) ? lines.join(' ') : lines; // texte lu, sans coupures
  const signature = source.join('\n');
  const longest = Math.max(...source.map((row) => row.length));

  // Une transformation par lettre, calculée une fois pour un texte donné.
  const shapes = useMemo(() => {
    const rand = seededRandom(hashString(signature));
    return signature.split('\n').map((row) =>
      [...row].map(() => ({
        rotate: between(rand, -5, 5) * wobble,
        scaleX: 1 + between(rand, -0.07, 0.04) * wobble,
        scaleY: 1 + between(rand, -0.06, 0.14) * wobble,
        skewX: between(rand, -4, 4) * wobble,
        y: `${between(rand, -0.03, 0.03) * wobble}em`,
      })),
    );
  }, [signature, wobble]);

  let letterIndex = 0;

  return (
    <Tag
      id={id}
      aria-label={label}
      className={cx('lettering', fit && 'text-fit', className)}
      style={fit ? { '--chars': Math.max(longest, 4) } : undefined}
    >
      {source.map((row, rowIndex) => (
        <span
          key={`${row}-${rowIndex}`}
          aria-hidden="true"
          className={cx('block whitespace-nowrap', lineClassName)}
        >
          {[...row].map((char, charIndex) => {
            const shape = shapes[rowIndex][charIndex];
            const order = letterIndex++;

            if (char === ' ') return <Fragment key={charIndex}>{'\u00a0'}</Fragment>;

            const hidden = {
              ...shape,
              y: '-0.6em',
              opacity: 0,
              rotate: shape.rotate * 4,
            };
            const shown = { ...shape, opacity: 1 };
            const play =
              trigger === 'inView'
                ? { whileInView: shown, viewport: { once: true, amount: 0.5 } }
                : { animate: shown };

            return (
              <motion.span
                key={charIndex}
                className="inline-block origin-bottom will-change-transform"
                initial={hidden}
                {...play}
                transition={{ ...SPRING_BOUNCY, delay: delay + order * 0.06 }}
                whileHover={{ scaleY: shape.scaleY * 0.86, scaleX: shape.scaleX * 1.08 }}
                whileTap={{ scaleY: shape.scaleY * 0.8, scaleX: shape.scaleX * 1.12 }}
              >
                {char}
              </motion.span>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}
