'use client';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { needs } from '@/lib/content';
import SmartLink from './SmartLink';
import { useCalm } from './CalmProvider';

export default function NeedChooser() {
  const [active, setActive] = useState(null);
  const { calm, setCalm } = useCalm();
  const need = needs.find((n) => n.id === active);

  const choose = (n) => {
    setActive(n.id === active ? null : n.id);
    // Someone who has just lost a loved one should not be met with movement.
    if (n.calm && !calm) setCalm(true);
  };

  return (
    <div className="chooser">
      <p className="chooser-title" id="chooser-title">What do you need today?</p>
      <p className="chooser-hint">Choose one. We will show you the next step.</p>
      <div className="chooser-options" role="group" aria-labelledby="chooser-title">
        {needs.map((n) => (
          <button
            key={n.id}
            type="button"
            className="chooser-option"
            aria-pressed={active === n.id}
            aria-controls="chooser-panel"
            onClick={() => choose(n)}
          >
            <span>{n.label}</span>
            <span className="tag">{n.short}</span>
          </button>
        ))}
      </div>
      <div id="chooser-panel" aria-live="polite">
        <AnimatePresence mode="wait">
          {need && (
            <motion.div
              key={need.id}
              className="chooser-panel"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <p style={{ margin: 0 }}>{need.intro}</p>
              <ol>
                {need.steps.map((s, i) => (
                  <li key={s}>
                    <span>{i + 1}</span>
                    {s}
                  </li>
                ))}
              </ol>
              <div className="btn-row" style={{ alignItems: 'center', gap: 18 }}>
                <SmartLink href={need.cta.href} external={need.cta.external}>
                  {need.cta.label}
                </SmartLink>
                <a className="text-link" href={need.more.href}>{need.more.label}</a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
