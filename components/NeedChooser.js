'use client';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { needs } from '@/lib/content';
import SmartLink from './SmartLink';
import { useCalm } from './CalmProvider';
import { needIcons } from './Icons';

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
    <div>
      <div className="chooser-options" role="group" aria-label="What do you need today?">
        {needs.map((n) => {
          const Icon = needIcons[n.id];
          return (
            <button key={n.id} type="button" className="chooser-option" aria-pressed={active === n.id} aria-controls="chooser-panel" onClick={() => choose(n)}>
              <span className="icon"><Icon /></span>
              <span>
                {n.label}
                <small>{n.short}</small>
              </span>
            </button>
          );
        })}
      </div>
      <div id="chooser-panel" aria-live="polite">
        <AnimatePresence mode="wait">
          {need && (
            <motion.div
              key={need.id}
              className={`chooser-panel${need.calm ? ' calm' : ''}`}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="chooser-panel-inner">
                <p style={{ margin: 0, fontSize: '1.08rem' }}>{need.intro}</p>
                <ol>
                  {need.steps.map((s) => <li key={s}>{s}</li>)}
                </ol>
                <div className="btn-row" style={{ gap: 20 }}>
                  <SmartLink href={need.cta.href} external={need.cta.external}>{need.cta.label}</SmartLink>
                  <a className="text-link" href={need.more.href}>{need.more.label}</a>
                </div>
                {need.calm && (
                  <p className="muted" style={{ margin: '18px 0 0', fontSize: '0.86rem' }}>We have turned on Calm mode for you, so nothing on the page moves.</p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
