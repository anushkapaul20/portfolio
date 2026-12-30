import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { fireConfetti, fireStickerParty } from '../utils/confetti';
import { playFanfareSound, playStarSound } from '../utils/sound';

export const TOTAL_STARS = 5;

const QuestContext = createContext({
  foundStars: new Set(),
  collectStar: () => {},
  resetQuest: () => {},
  soundOn: false,
  setSoundOn: () => {},
  questCompleteOpen: false,
  closeQuestComplete: () => {},
});

export function QuestProvider({ children }) {
  const [foundStars, setFoundStars] = useState(() => {
    try {
      const saved = window.localStorage.getItem('anushka-stars-found');
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch {
      return new Set();
    }
  });

  const [soundOn, setSoundOn] = useState(false);
  const [questCompleteOpen, setQuestCompleteOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        'anushka-stars-found',
        JSON.stringify([...foundStars])
      );
    } catch {
      // Ignore storage errors.
    }
  }, [foundStars]);

  const collectStar = useCallback(
    (starId, event) => {
      setFoundStars((prev) => {
        if (prev.has(starId)) return prev;
        const next = new Set(prev);
        next.add(starId);

        if (event?.currentTarget) {
          const rect = event.currentTarget.getBoundingClientRect();
          fireConfetti(
            {
              x: (rect.left + rect.width / 2) / window.innerWidth,
              y: (rect.top + rect.height / 2) / window.innerHeight,
            },
            28
          );
        }

        if (next.size === TOTAL_STARS) {
          if (soundOn) playFanfareSound();
          fireStickerParty();
          setQuestCompleteOpen(true);
        } else if (soundOn) {
          playStarSound(next.size);
        }

        return next;
      });
    },
    [soundOn]
  );

  const resetQuest = useCallback(() => {
    setFoundStars(new Set());
    setQuestCompleteOpen(false);
  }, []);

  return (
    <QuestContext.Provider
      value={{
        foundStars,
        collectStar,
        resetQuest,
        soundOn,
        setSoundOn,
        questCompleteOpen,
        closeQuestComplete: () => setQuestCompleteOpen(false),
      }}
    >
      {children}
    </QuestContext.Provider>
  );
}

export function useQuest() {
  return useContext(QuestContext);
}

