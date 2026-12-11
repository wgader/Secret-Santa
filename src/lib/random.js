/**
 * Petit générateur pseudo-aléatoire déterministe (mulberry32).
 * Sert à « déformer » les lettres toujours de la même façon pour un même texte :
 * le rendu reste stable entre deux renders et deux rechargements.
 */
export function seededRandom(seed) {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), t | 1);
    r ^= r + Math.imul(r ^ (r >>> 7), r | 61);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

/** Hash simple d'une chaîne → entier, pour alimenter seededRandom. */
export function hashString(value) {
  let hash = 2166136261;
  for (const char of value) {
    hash ^= char.codePointAt(0);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

/** Nombre aléatoire entre min et max à partir d'un générateur. */
export const between = (rand, min, max) => min + rand() * (max - min);
