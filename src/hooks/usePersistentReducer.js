import { useEffect, useReducer } from 'react';

/**
 * useReducer + sauvegarde automatique dans le localStorage.
 * Recharger la page conserve la liste des invités et le tirage en cours.
 */
export function usePersistentReducer(reducer, initialState, storageKey) {
  const [state, dispatch] = useReducer(reducer, initialState, (fallback) => {
    try {
      const saved = localStorage.getItem(storageKey);
      return saved ? { ...fallback, ...JSON.parse(saved) } : fallback;
    } catch {
      return fallback;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
    } catch {
      // Navigation privée ou quota plein : l'appli reste utilisable sans sauvegarde.
    }
  }, [state, storageKey]);

  return [state, dispatch];
}
