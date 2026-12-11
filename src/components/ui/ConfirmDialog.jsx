import { Button } from './Button';
import { Dialog } from './Dialog';

/** Demande de confirmation générique (spoilers, nouveau tirage…). */
export function ConfirmDialog({
  kicker,
  title,
  children,
  confirmLabel,
  cancelLabel = 'Annuler',
  onConfirm,
  onClose,
}) {
  return (
    <Dialog onClose={onClose} labelledBy="confirm-title">
      <header className="flex flex-col gap-3">
        <p className="label text-accent">{kicker}</p>
        <h2
          id="confirm-title"
          className="lettering text-[2.75rem] leading-[0.9] md:text-[3.5rem]"
        >
          {title}
        </h2>
      </header>
      <p className="mt-4 text-ink-muted">{children}</p>
      <footer className="mt-8 flex flex-col gap-3 md:flex-row-reverse">
        <Button onClick={onConfirm} className="w-full md:w-auto">
          {confirmLabel}
        </Button>
        <Button variant="ghost" onClick={onClose} className="w-full md:w-auto">
          {cancelLabel}
        </Button>
      </footer>
    </Dialog>
  );
}
