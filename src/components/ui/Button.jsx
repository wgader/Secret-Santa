import { motion } from 'motion/react';
import { cx } from '../../lib/cx';

const VARIANTS = {
  primary: 'btn btn-primary',
  ghost: 'btn btn-ghost',
  inverse: 'btn btn-inverse',
  link: 'btn-link',
};

/**
 * Bouton de l'app. Les variantes sont des classes du design system
 * (voir @layer components) ; Motion ajoute le petit écrasement au toucher.
 */
export function Button({
  variant = 'primary',
  className,
  children,
  type = 'button',
  ...props
}) {
  return (
    <motion.button
      type={type}
      className={cx(VARIANTS[variant], className)}
      whileTap={props.disabled ? undefined : { scale: 0.96, rotate: -1 }}
      transition={{ type: 'spring', stiffness: 500, damping: 20 }}
      {...props}
    >
      {children}
    </motion.button>
  );
}
