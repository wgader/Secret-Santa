import { MIN_GUESTS } from './draw';

export const MAX_NAME_LENGTH = 24;

/** Normalise un prénom pour la comparaison : casse et accents ignorés. */
const normalize = (name) =>
  name
    .trim()
    .toLocaleLowerCase('fr')
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '');

/**
 * Valide un prénom avant ajout.
 * @returns {string | null} le message d'erreur, ou null si tout va bien.
 */
export function validateGuestName(rawName, guests) {
  const name = rawName.trim();

  if (!name) return 'Écrivez un prénom avant de l’ajouter.';
  if (name.length > MAX_NAME_LENGTH) return `${MAX_NAME_LENGTH} caractères maximum.`;

  const duplicate = guests.find((guest) => normalize(guest.name) === normalize(name));
  if (duplicate) return `${duplicate.name} est déjà sur la liste.`;

  return null;
}

/** Met une majuscule au début de chaque partie du prénom (« jean-luc » → « Jean-Luc »). */
export const formatName = (rawName) =>
  rawName
    .trim()
    .replace(/\s+/g, ' ')
    .replace(
      /(^|[\s-])(\p{L})/gu,
      (_, sep, letter) => sep + letter.toLocaleUpperCase('fr'),
    );

/** Nombre d'invités qu'il manque pour pouvoir lancer le tirage. */
export const missingGuests = (guests) => Math.max(0, MIN_GUESTS - guests.length);

export const createId = () =>
  globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16)}`;
