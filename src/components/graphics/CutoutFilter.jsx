/**
 * Filtres SVG partagés, déclarés une seule fois dans l'app.
 * #cutout      : grands lettrages — contours ondulés + bord rugueux de gouache.
 * #cutout-soft : petits éléments (boutons, logo) — même effet, plus discret.
 */
export function CutoutFilter() {
  return (
    <svg aria-hidden="true" focusable="false" className="absolute size-0">
      <defs>
        <filter id="cutout" x="-5%" y="-5%" width="110%" height="110%">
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
        <filter id="cutout-soft" x="-5%" y="-10%" width="110%" height="120%">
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
