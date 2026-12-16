import { motion } from 'motion/react';
import { useId } from 'react';
import { cx } from '../../lib/cx';
import { between, seededRandom } from '../../lib/random';

/*
 * Éléments graphiques décoratifs, dessinés en SVG (aucune image à charger).
 * Tous sont masqués aux lecteurs d'écran (aria-hidden) et leurs boucles sont
 * des animations CSS sur `transform` uniquement : légères, même sur mobile,
 * et coupées si l'utilisateur demande moins d'animations.
 */

/** Neige qui tombe : des pastilles de papier, toujours placées pareil (seed). */
export function Snowfall({ count = 26, seed = 12, className }) {
  const rand = seededRandom(seed);
  const flakes = Array.from({ length: count }, () => ({
    x: between(rand, 0, 100),
    r: between(rand, 0.35, 1.1),
    duration: between(rand, 9, 18),
    delay: -between(rand, 0, 18),
    drift: between(rand, -6, 6),
  }));

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
      className={cx('pointer-events-none absolute inset-0 size-full', className)}
    >
      {flakes.map((flake, index) => (
        <circle
          key={index}
          className="snowflake"
          cx={flake.x}
          cy={-4}
          r={flake.r}
          fill="currentColor"
          style={{
            '--drift': `${flake.drift}px`,
            animationDuration: `${flake.duration}s`,
            animationDelay: `${flake.delay}s`,
          }}
        />
      ))}
    </svg>
  );
}

/** Boule de sapin suspendue à un fil, qui se balance. */
export function Bauble({
  length = 60,
  size = 30,
  className,
  tone = 'text-accent',
  delay = 0,
}) {
  const height = length + size;
  return (
    <motion.svg
      aria-hidden="true"
      viewBox={`0 0 ${size} ${height}`}
      width={size}
      height={height}
      className={cx('swing pointer-events-none absolute origin-top', tone, className)}
      style={{ animationDelay: `${delay}s` }}
      initial={{ y: -height }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 120, damping: 11, delay: 0.6 + delay }}
    >
      <line
        x1={size / 2}
        x2={size / 2}
        y1="0"
        y2={length}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeDasharray="3 2"
        opacity="0.6"
      />
      <rect
        x={size / 2 - 4}
        y={length - 2}
        width="8"
        height="6"
        rx="1.5"
        fill="currentColor"
      />
      <circle cx={size / 2} cy={length + size / 2} r={size / 2 - 1} fill="currentColor" />
      {/* reflet découpé */}
      <path
        d={`M${size * 0.3} ${length + size * 0.38} q${size * 0.12} -${size * 0.16} ${size * 0.3} -${size * 0.12}`}
        stroke="var(--color-surface)"
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
      />
    </motion.svg>
  );
}

/** Étoile à quatre branches qui scintille. */
export function Sparkle({ className, delay = 0 }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={cx('twinkle pointer-events-none absolute', className)}
      style={{ animationDelay: `${delay}s` }}
    >
      <path
        d="M12 0c.8 6.4 4.6 10.6 12 12-7.4 1.4-11.2 5.6-12 12-.8-6.4-4.6-10.6-12-12 7.4-1.4 11.2-5.6 12-12Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Tampon rond qui tourne lentement, comme une étiquette de grand magasin. */
export function Stamp({ text, className }) {
  const pathId = useId();
  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 120 120"
      className={cx('pointer-events-none absolute', className)}
      initial={{ scale: 0, rotate: -90 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ type: 'spring', stiffness: 180, damping: 14, delay: 1.6 }}
    >
      <g className="spin">
        <circle cx="60" cy="60" r="58" fill="currentColor" />
        <defs>
          <path id={pathId} d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
        </defs>
        <text
          className="font-sans font-bold uppercase"
          fontSize="11.5"
          letterSpacing="2.4"
          fill="var(--color-surface)"
        >
          <textPath href={`#${pathId}`}>{text}</textPath>
        </text>
      </g>
      <path
        d="M60 38c1.4 11 7.9 18.2 20.6 20.6C67.9 61 61.4 68.2 60 79.2 58.6 68.2 52.1 61 39.4 58.6 52.1 56.2 58.6 49 60 38Z"
        fill="var(--color-surface)"
      />
    </motion.svg>
  );
}
