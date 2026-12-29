import { createContext, useContext, useEffect, useState } from 'react';
import { MOODS } from '../data/portfolioData';

const MoodContext = createContext({
  mood: 'sunny',
  setMood: () => {},
  moods: MOODS,
});

export function MoodProvider({ children }) {
  const [mood, setMood] = useState(() => {
    try {
      const saved = window.localStorage.getItem('anushka-portfolio-mood');
      return MOODS.some((m) => m.id === saved) ? saved : 'sunny';
    } catch {
      return 'sunny';
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-mood', mood);
    try {
      window.localStorage.setItem('anushka-portfolio-mood', mood);
    } catch {
      // Ignore storage errors in restricted browsing modes.
    }
  }, [mood]);

  return (
    <MoodContext.Provider value={{ mood, setMood, moods: MOODS }}>
      {children}
    </MoodContext.Provider>
  );
}

export function useMood() {
  return useContext(MoodContext);
}

