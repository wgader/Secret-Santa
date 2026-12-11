import { cx } from '../../lib/cx';

/**
 * Prénom en lettrage d'affiche qui occupe toute la place disponible :
 * court → grand, long → plus petit, très long → passe à la ligne.
 * Le conteneur (@container) sert de référence de largeur.
 */
export function FitText({ children, max = '2.25rem', className, as: Tag = 'span' }) {
  const text = String(children);

  return (
    <span className="@container block min-w-0 flex-1">
      <Tag
        className={cx('block font-display text-fit uppercase', className)}
        style={{ '--chars': Math.max(text.length, 6), '--fit-max': max }}
      >
        {text}
      </Tag>
    </span>
  );
}
