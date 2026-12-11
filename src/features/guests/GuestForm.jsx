import { AnimatePresence, motion, useAnimate } from 'motion/react';
import { useId, useState } from 'react';
import { Button } from '../../components/ui/Button';
import { MAX_NAME_LENGTH, validateGuestName } from '../../lib/guests';

/**
 * Formulaire d'ajout d'un invité.
 * Validation : champ vide et doublons (casse et accents ignorés) refusés.
 * Entrée ou le bouton soumettent le formulaire (comportement natif du <form>).
 */
export function GuestForm({ guests, onAdd }) {
  const [name, setName] = useState('');
  const [error, setError] = useState(null);
  const [scope, animate] = useAnimate();
  const inputId = useId();
  const errorId = useId();

  const handleSubmit = (event) => {
    event.preventDefault();
    const problem = validateGuestName(name, guests);

    if (problem) {
      setError(problem);
      // Petit « non » de la tête sur le champ
      animate(scope.current, { x: [0, -10, 9, -6, 4, 0] }, { duration: 0.45 });
      return;
    }

    onAdd(name);
    setName('');
    setError(null);
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3">
      <label htmlFor={inputId} className="label text-ink-muted">
        Ajouter un prénom
      </label>

      <fieldset ref={scope} className="flex items-end gap-3">
        <input
          id={inputId}
          className="field min-w-0 flex-1"
          type="text"
          value={name}
          onChange={(event) => {
            setName(event.target.value);
            if (error) setError(null);
          }}
          placeholder="Lucas, Inès, Mamie…"
          autoComplete="off"
          autoCapitalize="words"
          enterKeyHint="done"
          maxLength={MAX_NAME_LENGTH + 10}
          aria-invalid={Boolean(error)}
          aria-describedby={errorId}
        />
        <Button type="submit" className="shrink-0 px-5" aria-label="Ajouter l’invité">
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5">
            <path
              d="M12 4.5v15M4.5 12h15"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          </svg>
          <span className="hidden md:inline">Ajouter</span>
        </Button>
      </fieldset>

      <p id={errorId} role="alert" aria-live="assertive" className="min-h-6">
        <AnimatePresence mode="wait">
          {error && (
            <motion.strong
              key={error}
              className="block font-bold text-danger"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              {error}
            </motion.strong>
          )}
        </AnimatePresence>
      </p>
    </form>
  );
}
