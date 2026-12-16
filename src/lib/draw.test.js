import { describe, expect, it } from 'vitest';
import { drawPairs, MIN_GUESTS, shuffle } from './draw';
import { seededRandom } from './random';

const guestsOf = (count) =>
  Array.from({ length: count }, (_, i) => ({ id: `g${i}`, name: `Invité ${i}` }));

describe('shuffle', () => {
  it('garde les mêmes éléments sans modifier la liste d’origine', () => {
    const list = [1, 2, 3, 4, 5];
    const result = shuffle(list, seededRandom(1));
    expect(result).toHaveLength(list.length);
    expect([...result].sort()).toEqual(list);
    expect(list).toEqual([1, 2, 3, 4, 5]);
  });
});

describe('drawPairs', () => {
  it(`refuse un tirage sous ${MIN_GUESTS} invités`, () => {
    expect(() => drawPairs(guestsOf(MIN_GUESTS - 1))).toThrow();
  });

  it('ne fait jamais tirer quelqu’un lui-même (500 tirages, de 3 à 12 invités)', () => {
    for (let seed = 0; seed < 500; seed += 1) {
      const guests = guestsOf(3 + (seed % 10));
      const pairs = drawPairs(guests, seededRandom(seed));
      for (const [giver, receiver] of Object.entries(pairs)) {
        expect(receiver).not.toBe(giver);
      }
    }
  });

  it('donne un destinataire unique à chaque invité (chacun reçoit un cadeau)', () => {
    const guests = guestsOf(8);
    const pairs = drawPairs(guests, seededRandom(42));
    const ids = guests.map((guest) => guest.id);
    expect(Object.keys(pairs).sort()).toEqual([...ids].sort());
    expect(Object.values(pairs).sort()).toEqual([...ids].sort());
  });

  it('reste valide même si le hasard ne coopère pas (filet de sécurité)', () => {
    // Hasard « bloqué » juste sous 1 : Fisher-Yates ne permute jamais rien, chaque
    // mélange laisse tout le monde face à lui-même → le filet de sécurité prend le relais.
    const pairs = drawPairs(guestsOf(4), () => 0.999);
    for (const [giver, receiver] of Object.entries(pairs)) {
      expect(receiver).not.toBe(giver);
    }
    expect(new Set(Object.values(pairs)).size).toBe(4);
  });
});
