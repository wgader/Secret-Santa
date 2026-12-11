import { useEffect } from 'react';

/** Bloque le scroll de la page tant qu'un écran plein (dialog) est ouvert. */
export function useBodyScrollLock(active = true) {
  useEffect(() => {
    if (!active) return undefined;
    const { overflow } = document.documentElement.style;
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = overflow;
    };
  }, [active]);
}
