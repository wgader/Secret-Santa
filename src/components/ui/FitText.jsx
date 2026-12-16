import { cx } from '../../lib/cx';

/**
 * Prénom en lettrage d'affiche qui occupe toute la place disponible :
 * court → grand, long → plus petit, très long → passe à la ligne.
 *
 * Aucun élément enveloppant : c'est l'ancêtre marqué `@container` (la ligne
 * de liste, le bouton…) qui sert de référence de largeur. `reserve` retire la
 * place des voisins, `share` partage la largeur entre plusieurs prénoms.
 *
 * @param {string|Component} as  balise rendue (p, strong, dt, dd…) ou
 *                                composant Motion (motion.dt…)
 */
export function FitText({
  children,
  as: Tag = 'p',
  max = '2.25rem',
  reserve = '0rem',
  share = 1,
  className,
  ...props
}) {
  const text = String(children);

  return (
    <Tag
      {...props}
      className={cx('min-w-0 flex-1 font-display text-fit uppercase', className)}
      style={{
        '--chars': Math.max(text.length, 6),
        '--fit-max': max,
        '--fit-reserve': reserve,
        '--fit-share': share,
      }}
    >
      {text}
    </Tag>
  );
}
