import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MotionConfig } from 'framer-motion';
import { MoodProvider } from './context/MoodContext';
import { RoleProvider } from './context/RoleContext';
import App from './App.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <MoodProvider>
        <RoleProvider>
          <App />
        </RoleProvider>
      </MoodProvider>
    </MotionConfig>
  </StrictMode>
);
