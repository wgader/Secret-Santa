import { describe, expect, it } from 'vitest';
import { formatName, MAX_NAME_LENGTH, missingGuests, validateGuestName } from './guests';

const guests = [
  { id: '1', name: 'Lucas' },
  { id: '2', name: 'Inès' },
];

describe('validateGuestName', () => {
  it('refuse un champ vide ou rempli d’espaces', () => {
    expect(validateGuestName('', guests)).toMatch(/prénom/);
    expect(validateGuestName('   ', guests)).toMatch(/prénom/);
  });

  it('refuse les doublons sans tenir compte de la casse', () => {
    expect(validateGuestName('lucas', guests)).toMatch(/déjà/);
    expect(validateGuestName('LUCAS', guests)).toMatch(/déjà/);
  });

  it('refuse les doublons sans tenir compte des accents ni des espaces autour', () => {
    expect(validateGuestName('  ines ', guests)).toMatch(/déjà/);
  });

  it('refuse un prénom trop long', () => {
    expect(validateGuestName('a'.repeat(MAX_NAME_LENGTH + 1), guests)).toMatch(/maximum/);
  });

  it('accepte un nouveau prénom', () => {
    expect(validateGuestName('Mamie', guests)).toBeNull();
  });
});

describe('formatName', () => {
  it('met les majuscules et nettoie les espaces', () => {
    expect(formatName('  jean-luc   de la  forêt ')).toBe('Jean-Luc De La Forêt');
    expect(formatName('élodie')).toBe('Élodie');
  });
});

describe('missingGuests', () => {
  it('compte les invités manquants pour lancer le tirage', () => {
    expect(missingGuests([])).toBe(3);
    expect(missingGuests(guests)).toBe(1);
    expect(
      missingGuests([...guests, { id: '3', name: 'Zoé' }, { id: '4', name: 'Max' }]),
    ).toBe(0);
  });
});
