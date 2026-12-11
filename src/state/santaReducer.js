import { drawPairs } from '../lib/draw';
import { createId, formatName } from '../lib/guests';

/** Les trois écrans de l'application, dans l'ordre du parcours. */
export const STEPS = ['landing', 'guests', 'draw'];

export const initialState = {
  step: 'landing',
  /** @type {{ id: string, name: string }[]} */
  guests: [],
  /** @type {Record<string, string> | null} donneur → destinataire */
  pairs: null,
  /** @type {string[]} ids des invités qui ont déjà vu leur destinataire */
  revealed: [],
};

/**
 * Toute la logique métier passe par ce reducer : les composants ne font
 * qu'envoyer des actions, ce qui garde l'état prévisible et facile à sauvegarder.
 */
export function santaReducer(state, action) {
  switch (action.type) {
    case 'go':
      return { ...state, step: action.step };

    case 'addGuest':
      return {
        ...state,
        guests: [...state.guests, { id: createId(), name: formatName(action.name) }],
        pairs: null,
        revealed: [],
      };

    case 'removeGuest':
      // Modifier la liste invalide un éventuel tirage précédent.
      return {
        ...state,
        guests: state.guests.filter((guest) => guest.id !== action.id),
        pairs: null,
        revealed: [],
      };

    case 'draw':
      return { ...state, step: 'draw', pairs: drawPairs(state.guests), revealed: [] };

    case 'markRevealed':
      if (state.revealed.includes(action.id)) return state;
      return { ...state, revealed: [...state.revealed, action.id] };

    case 'reset':
      return initialState;

    default:
      throw new Error(`Action inconnue : ${action.type}`);
  }
}
