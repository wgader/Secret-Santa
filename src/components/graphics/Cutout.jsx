import { motion } from 'motion/react';
import { CUTOUTS } from '../../data/cutouts';
import { cx } from '../../lib/cx';

/**
 * Silhouette découpée. L'image sert de masque : la couleur vient du token
 * de texte courant (text-brand, text-accent…), donc elle suit le thème.
 * Décorative par défaut (aria-hidden).
 */
export function Cutout({ name, className, style, ...motionProps }) {
  const { src, ratio } = CUTOUTS[name];

  return (
    <motion.span
      aria-hidden="true"
      className={cx('block silhouette', className)}
      style={{ maskImage: `url(${src})`, aspectRatio: ratio, ...style }}
      {...motionProps}
    />
  );
}
