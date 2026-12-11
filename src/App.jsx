import { AnimatePresence, MotionConfig } from 'motion/react';
import { CutoutFilter } from './components/graphics/CutoutFilter';
import { Curtain } from './components/layout/Curtain';
import { SiteFooter } from './components/layout/SiteFooter';
import { SiteHeader } from './components/layout/SiteHeader';
import { DrawScreen } from './features/draw/DrawScreen';
import { GuestsScreen } from './features/guests/GuestsScreen';
import { LandingScreen } from './features/landing/LandingScreen';
import { usePersistentReducer } from './hooks/usePersistentReducer';
import { initialState, santaReducer } from './state/santaReducer';

const STORAGE_KEY = 'santa-secret:v1';

/**
 * Racine de l'app : détient l'état (sauvegardé en localStorage) et choisit
 * l'écran à afficher. Chaque écran ne reçoit que ce dont il a besoin.
 */
export default function App() {
  const [state, dispatch] = usePersistentReducer(santaReducer, initialState, STORAGE_KEY);
  const { step, guests, pairs, revealed } = state;

  const go = (target) => {
    dispatch({ type: 'go', step: target });
    window.scrollTo({ top: 0 });
  };

  // Sécurité : on n'affiche le tirage que s'il existe vraiment.
  const screen = step === 'draw' && !pairs ? 'guests' : step;

  return (
    <MotionConfig reducedMotion="user">
      <CutoutFilter />
      <Curtain trigger={screen} />

      <SiteHeader step={screen} onHome={() => go('landing')} />

      <AnimatePresence mode="wait">
        {screen === 'landing' && (
          <LandingScreen
            key="landing"
            hasSession={guests.length > 0}
            onStart={() => go(pairs ? 'draw' : 'guests')}
          />
        )}

        {screen === 'guests' && (
          <GuestsScreen
            key="guests"
            guests={guests}
            onAdd={(name) => dispatch({ type: 'addGuest', name })}
            onRemove={(id) => dispatch({ type: 'removeGuest', id })}
            onDraw={() => {
              dispatch({ type: 'draw' });
              window.scrollTo({ top: 0 });
            }}
            onBack={() => go('landing')}
          />
        )}

        {screen === 'draw' && (
          <DrawScreen
            key="draw"
            guests={guests}
            pairs={pairs}
            revealed={revealed}
            onReveal={(id) => dispatch({ type: 'markRevealed', id })}
            onRedraw={() => dispatch({ type: 'draw' })}
            onEditGuests={() => go('guests')}
          />
        )}
      </AnimatePresence>

      <SiteFooter />
    </MotionConfig>
  );
}
