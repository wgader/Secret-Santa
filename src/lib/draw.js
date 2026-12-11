/**
 * Algorithme du tirage au sort.
 *
 * Objectif : associer chaque invité à un destinataire, sans que personne
 * ne tombe sur lui-même (en maths : un « dérangement »).
 *
 * Méthode : on mélange la liste (Fisher-Yates) et on recommence tant qu'un
 * invité se retrouve face à lui-même. Environ 37 % des mélanges sont valides,
 * donc il faut ~3 essais en moyenne : c'est instantané, et chaque tirage
 * valide a exactement la même probabilité de sortir (tirage équitable).
 */

export const MIN_GUESTS = 3;
const MAX_ATTEMPTS = 1000;

/** Mélange de Fisher-Yates : renvoie une copie mélangée, sans muter l'original. */
export function shuffle(list, random = Math.random) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * @param {{ id: string }[]} guests
 * @returns {Record<string, string>} { idDuDonneur: idDuDestinataire }
 */
export function drawPairs(guests, random = Math.random) {
  if (guests.length < MIN_GUESTS) {
    throw new Error(`Il faut au moins ${MIN_GUESTS} invités pour lancer le tirage.`);
  }

  const ids = guests.map((guest) => guest.id);

  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt += 1) {
    const receivers = shuffle(ids, random);
    const nobodyGetsThemself = receivers.every((receiver, i) => receiver !== ids[i]);

    if (nobodyGetsThemself) {
      return Object.fromEntries(ids.map((giver, i) => [giver, receivers[i]]));
    }
  }

  // Filet de sécurité (statistiquement jamais atteint) : chacun offre au suivant
  // dans un cercle mélangé, ce qui garantit l'absence d'auto-attribution.
  const circle = shuffle(ids, random);
  return Object.fromEntries(
    circle.map((giver, i) => [giver, circle[(i + 1) % circle.length]]),
  );
}
