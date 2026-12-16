import { motion } from 'motion/react';
import { useEffect } from 'react';
import { SPRING_SOFT } from '../../data/motion';

/**
 * Petit message de confirmation (« Nouveau tirage effectué… ») qui monte en
 * bas de l'écran puis disparaît tout seul.
 *
 * L'élément <output> reste toujours monté : c'est une région `aria-live`
 * stable, donc le lecteur d'écran annonce bien chaque nouveau message.
 */
export function Notice({ message, onDone, duration = 3500 }) {
  useEffect(() => {
    if (!message) return undefined;
    const timer = window.setTimeout(onDone, duration);
    return () => window.clearTimeout(timer);
  }, [message, onDone, duration]);

  return (
    <motion.output
      aria-live="polite"
      className="paper pointer-events-none fixed inset-x-5 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-40 mx-auto block max-w-[26rem] bg-brand px-5 py-4 text-center font-semibold text-ink-inverse shadow-[0_0.75rem_2rem_rgb(29_15_13/0.25)]"
      initial={false}
      animate={
        message ? { y: 0, opacity: 1, rotate: -1 } : { y: 40, opacity: 0, rotate: 2 }
      }
      transition={SPRING_SOFT}
    >
      {message}
    </motion.output>
  );
}
