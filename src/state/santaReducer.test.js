import { describe, expect, it } from 'vitest';
import { initialState, santaReducer } from './santaReducer';

const withGuests = (...names) =>
  names.reduce(
    (state, name) => santaReducer(state, { type: 'addGuest', name }),
    initialState,
  );

describe('santaReducer', () => {
  it('ajoute un invité avec un prénom mis en forme', () => {
    const state = withGuests('  zoé ');
    expect(state.guests).toHaveLength(1);
    expect(state.guests[0].name).toBe('Zoé');
  });

  it('lance le tirage et passe à l’écran de tirage', () => {
    const state = santaReducer(withGuests('A', 'B', 'C'), { type: 'draw' });
    expect(state.step).toBe('draw');
    expect(Object.keys(state.pairs)).toHaveLength(3);
    expect(state.revealed).toEqual([]);
  });

  it('modifier la liste annule le tirage en cours', () => {
    const drawn = santaReducer(withGuests('A', 'B', 'C'), { type: 'draw' });
    const state = santaReducer(drawn, { type: 'removeGuest', id: drawn.guests[0].id });
    expect(state.pairs).toBeNull();
    expect(state.revealed).toEqual([]);
  });

  it('ne compte qu’une fois un invité qui revoit sa carte', () => {
    const drawn = santaReducer(withGuests('A', 'B', 'C'), { type: 'draw' });
    const id = drawn.guests[0].id;
    const once = santaReducer(drawn, { type: 'markRevealed', id });
    expect(santaReducer(once, { type: 'markRevealed', id })).toBe(once);
  });

  it('un nouveau tirage remet les révélations à zéro', () => {
    let state = santaReducer(withGuests('A', 'B', 'C'), { type: 'draw' });
    state = santaReducer(state, { type: 'markRevealed', id: state.guests[0].id });
    expect(santaReducer(state, { type: 'draw' }).revealed).toEqual([]);
  });

  it('« Nouvelle partie » remet tout à zéro', () => {
    const drawn = santaReducer(withGuests('A', 'B', 'C'), { type: 'draw' });
    expect(santaReducer(drawn, { type: 'reset' })).toEqual(initialState);
  });

  it('refuse une action inconnue', () => {
    expect(() => santaReducer(initialState, { type: 'nope' })).toThrow();
  });
});
