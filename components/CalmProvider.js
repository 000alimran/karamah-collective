'use client';
import { createContext, useContext, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';

const CalmContext = createContext({ calm: false, setCalm: () => {} });

export function useCalm() {
  return useContext(CalmContext);
}

// "Calm mode": one switch that stops every animation on the site.
// Useful for grief, sensory sensitivity, or simply preference. Remembered on this device.
export default function CalmProvider({ children }) {
  const [calm, setCalmState] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem('karamah-calm') === 'true';
    setCalmState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.calm = calm ? 'true' : 'false';
  }, [calm]);

  const setCalm = (value) => {
    setCalmState(value);
    try {
      window.localStorage.setItem('karamah-calm', String(value));
    } catch {}
  };

  return (
    <CalmContext.Provider value={{ calm, setCalm }}>
      <MotionConfig reducedMotion={calm ? 'always' : 'user'}>{children}</MotionConfig>
    </CalmContext.Provider>
  );
}
