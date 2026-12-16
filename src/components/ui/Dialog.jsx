import { motion } from 'motion/react';
import { useLayoutEffect, useRef } from 'react';
import { useBodyScrollLock } from '../../hooks/useBodyScrollLock';
import { EASE_OUT } from '../../data/motion';
import { cx } from '../../lib/cx';

/**
 * Modale basée sur l'élément natif <dialog> : focus piégé, touche Échap et
 * accessibilité gérés par le navigateur. À rendre dans un <AnimatePresence>
 * pour profiter de l'animation de sortie.
 *
 * @param {'sheet'|'fullscreen'} variant  feuille en bas d'écran ou plein écran
 */
export function Dialog({ onClose, labelledBy, variant = 'sheet', className, children }) {
  const ref = useRef(null);
  useBodyScrollLock();

  // Ouverture en layout effect : la <dialog> doit être visible AVANT que
  // Motion lance l'animation d'entrée, sinon la feuille apparaît d'un coup
  // (animation jouée sur un élément encore masqué) puis « saute ».
  useLayoutEffect(() => {
    const dialog = ref.current;
    if (!dialog.open) dialog.showModal();
    return () => dialog.open && dialog.close();
  }, []);

  const handleCancel = (event) => {
    event.preventDefault(); // on laisse React fermer, pour jouer l'animation de sortie
    onClose();
  };

  const isSheet = variant === 'sheet';

  return (
    <motion.dialog
      ref={ref}
      aria-labelledby={labelledBy}
      onCancel={handleCancel}
      onClick={(event) => isSheet && event.target === event.currentTarget && onClose()}
      className={cx(
        'fixed inset-0 m-0 size-full max-h-none max-w-none bg-transparent p-0 backdrop:bg-transparent',
        isSheet && 'flex items-end justify-center md:items-center',
      )}
      initial={{ backgroundColor: 'rgb(29 15 13 / 0)' }}
      animate={{
        backgroundColor: isSheet ? 'rgb(29 15 13 / 0.55)' : 'rgb(29 15 13 / 0)',
      }}
      exit={{ backgroundColor: 'rgb(29 15 13 / 0)' }}
      transition={{ duration: 0.35 }}
    >
      <motion.article
        className={cx(
          isSheet
            ? 'paper w-full max-w-[36rem] rounded-b-none px-6 pt-8 pb-[max(2rem,env(safe-area-inset-bottom))] md:rounded-b-[inherit] md:px-10 md:pb-10'
            : 'size-full',
          className,
        )}
        initial={isSheet ? { y: '100%' } : { clipPath: 'inset(100% 0 0 0)' }}
        animate={isSheet ? { y: 0 } : { clipPath: 'inset(0% 0 0 0)' }}
        exit={isSheet ? { y: '100%' } : { clipPath: 'inset(0 0 100% 0)' }}
        transition={{ duration: 0.6, ease: EASE_OUT }}
      >
        {children}
      </motion.article>
    </motion.dialog>
  );
}
