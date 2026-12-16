import { motion } from 'motion/react';
import { EASE_OUT } from '../../data/motion';
import { useScreenDelay } from '../../hooks/useScreenDelay';
import { cx } from '../../lib/cx';

/**
 * Conteneur d'un écran. Entrée après l'écran de chargement (voir PageLoader),
 * sortie en fondu rapide. Rendu en <main> : un seul écran visible à la fois.
 * `contained={false}` laisse les sections gérer leur largeur (aplats pleine largeur).
 */
export function Screen({ children, className, labelledBy, contained = true }) {
  const delay = useScreenDelay();
  return (
    <motion.main
      aria-labelledby={labelledBy}
      className={cx(
        'flex flex-1 flex-col',
        contained && 'shell pt-6 md:pt-10',
        className,
      )}
      initial={{ opacity: 0, y: 32 }}
      animate={{
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, ease: EASE_OUT, delay },
      }}
      exit={{ opacity: 0, transition: { duration: 0.25 } }}
    >
      {children}
    </motion.main>
  );
}
