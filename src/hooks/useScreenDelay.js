import { createContext, useContext } from 'react';

/**
 * Délai (en secondes) avant l'entrée du contenu d'un écran.
 * Court au premier affichage, plus long après un changement de page : le
 * contenu attend que l'écran de chargement se retire avant d'apparaître.
 */
export const ScreenDelayContext = createContext(0);

export const useScreenDelay = () => useContext(ScreenDelayContext);
