/**
 * Filtres SVG partagés, déclarés une seule fois dans l'app.
 * #cutout      : grands lettrages — contours ondulés + bord rugueux de gouache.
 * #cutout-soft : petits éléments (boutons, logo) — même effet, plus discret.
 *
 * Zones de filtre larges (y -40 %) : les lettres qui tombent en tournant ne
 * sont plus rognées pendant leur animation.
 */
export function CutoutFilter() {
  return (
    <svg aria-hidden="true" focusable="false" className="absolute size-0">
      <defs>
        <filter id="cutout" x="-10%" y="-40%" width="120%" height="180%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.012"
            numOctaves="2"
            seed="7"
            result="wave"
          />
          <feDisplacementMap in="SourceGraphic" in2="wave" scale="9" result="wavy" />
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves="1"
            seed="3"
            result="grain"
          />
          <feDisplacementMap in="wavy" in2="grain" scale="1.6" />
        </filter>
        <filter id="cutout-soft" x="-8%" y="-20%" width="116%" height="140%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.03"
            numOctaves="2"
            seed="11"
            result="wave"
          />
          <feDisplacementMap in="SourceGraphic" in2="wave" scale="4" result="wavy" />
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves="1"
            seed="5"
            result="grain"
          />
          <feDisplacementMap in="wavy" in2="grain" scale="1.2" />
        </filter>
      </defs>
    </svg>
  );
}
