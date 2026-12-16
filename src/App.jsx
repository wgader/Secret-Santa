import { AnimatePresence, MotionConfig } from 'motion/react';
import { useState } from 'react';
import { CutoutFilter } from './components/graphics/CutoutFilter';
import { PageLoader } from './components/layout/PageLoader';
import { SiteFooter } from './components/layout/SiteFooter';
import { SiteHeader } from './components/layout/SiteHeader';
import { DrawScreen } from './features/draw/DrawScreen';
import { GuestsScreen } from './features/guests/GuestsScreen';
import { LandingScreen } from './features/landing/LandingScreen';
import { usePersistentReducer } from './hooks/usePersistentReducer';
import { ScreenDelayContext } from './hooks/useScreenDelay';
import { LOADER, SCREEN_DELAY } from './data/motion';
import { initialState, santaReducer } from './state/santaReducer';

const STORAGE_KEY = 'santa-secret:v1';

/**
 * Racine de l'app : détient l'état (sauvegardé en localStorage) et choisit
 * l'écran à afficher. Chaque écran ne reçoit que ce dont il a besoin.
 */
export default function App() {
  const [state, dispatch] = usePersistentReducer(santaReducer, initialState, STORAGE_KEY);
  const { step, guests, pairs, revealed } = state;
  // Passe à true au premier changement de page : les écrans attendront alors
  // que l'écran de chargement se retire avant d'apparaître.
  const [navigated, setNavigated] = useState(false);

  // Sécurité : on n'affiche le tirage que s'il existe vraiment.
  const screen = step === 'draw' && !pairs ? 'guests' : step;

  const navigate = (action, target) => {
    dispatch(action);
    if (target === screen) {
      // même écran (ex. « Nouvelle partie » depuis l'accueil) : pas de chargement
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setNavigated(true);
    // On remonte en haut seulement une fois la page recouverte : sinon on voit
    // l'ancien écran sauter vers le haut avant le chargement.
    window.setTimeout(() => window.scrollTo({ top: 0 }), LOADER.in * 1000);
  };

  const go = (target) => navigate({ type: 'go', step: target }, target);

  return (
    <MotionConfig reducedMotion="user">
      <CutoutFilter />
      <PageLoader trigger={screen} />

      <SiteHeader step={screen} onHome={() => go('landing')} />

      <ScreenDelayContext
        value={navigated ? SCREEN_DELAY.afterLoader : SCREEN_DELAY.first}
      >
        <AnimatePresence mode="wait">
          {screen === 'landing' && (
            <LandingScreen
              key="landing"
              hasSession={guests.length > 0}
              onStart={() => go(pairs ? 'draw' : 'guests')}
              onReset={() => navigate({ type: 'reset' }, 'landing')}
            />
          )}

          {screen === 'guests' && (
            <GuestsScreen
              key="guests"
              guests={guests}
              onAdd={(name) => dispatch({ type: 'addGuest', name })}
              onRemove={(id) => dispatch({ type: 'removeGuest', id })}
              onDraw={() => navigate({ type: 'draw' }, 'draw')}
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
              onReset={() => navigate({ type: 'reset' }, 'landing')}
            />
          )}
        </AnimatePresence>
      </ScreenDelayContext>

      <SiteFooter />
    </MotionConfig>
  );
}
