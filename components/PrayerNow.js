'use client';
import { useEffect, useState } from 'react';
import { ArchFrame, Ar } from './Arch';
import { HELSINKI, METHOD_NOTE, PRAYERS, extremes, fmt, now } from '@/lib/prayer';
import { photos } from '@/lib/content';

const PERIOD_LABEL = ['Fajr, before sunrise', 'Daytime, before Asr', 'Afternoon and Maghrib', 'Night, after Isha'];

function until(ms) {
  const m = Math.max(0, Math.round(ms / 60000));
  const h = Math.floor(m / 60);
  return h ? `${h} h ${m % 60} min` : `${m} min`;
}

// "Right now in Helsinki": the live prayer day, worked out in the browser.
// It also tells the page which part of the day it is, so the sky elsewhere can match.
export default function PrayerNow() {
  const [state, setState] = useState(null);

  useEffect(() => {
    const tick = () => {
      const d = new Date();
      const n = now(d);
      setState({ d, n, x: extremes(d) });
      document.documentElement.dataset.period = String(n.period);
    };
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  const clock = state ? state.d.toLocaleTimeString('en-GB', { timeZone: HELSINKI.tz, hour: '2-digit', minute: '2-digit' }) : '--:--';
  const date = state ? state.d.toLocaleDateString('en-GB', { timeZone: HELSINKI.tz, weekday: 'long', day: 'numeric', month: 'long' }) : '';

  return (
    <section className="section prayer-now" aria-labelledby="pn-title">
      <div className="container pn-grid">
        <div>
          <p className="eyebrow" id="pn-title">Right now in Helsinki</p>
          <div className="pn-clock" aria-live="polite">{clock}</div>
          <p className="pn-date">{date}</p>
          {state && (
            <div className="pn-current">
              <Ar className="pn-ar">{state.n.current.ar}</Ar>
              <div>
                <b>{PERIOD_LABEL[state.n.period]}</b>
                <span>{state.n.next.name} in {until(state.n.next.at - state.d)}, at {fmt(state.n.next.at)}</span>
              </div>
            </div>
          )}
          <ol className="pn-list">
            {PRAYERS.map((p) => {
              const item = state?.n.list.find((x) => x.key === p.key);
              const active = state && state.n.current.key === p.key;
              const past = state && item && item.at <= state.d && !active;
              return (
                <li key={p.key} className={`${active ? 'on' : ''}${past ? ' past' : ''}`}>
                  <span className="pn-arch" aria-hidden="true" />
                  <span>{p.name}</span>
                  <span className="pn-time">{item ? fmt(item.at) : '--:--'}</span>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="pn-side">
          <ArchFrame photo={photos.helsinkiHarbour} className="pn-photo" sizes={800} />
          {state && (
            <div className="pn-seasons">
              <div>
                <span className="pn-season"><span lang="fi">Kaamos</span> · the dark season</span>
                <b>Maghrib at {fmt(state.x.winter.t.maghrib)}</b>
                <span>On {state.x.winter.date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })}, all five prayers fit between {fmt(state.x.winter.t.fajr)} and {fmt(state.x.winter.t.isha)}.</span>
              </div>
              <div>
                <span className="pn-season"><span lang="fi">Yötön yö</span> · the nightless night</span>
                <b>Isha at {fmt(state.x.summer.t.isha)}</b>
                <span>On {state.x.summer.date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })}, Fajr returns at {fmt(state.x.summer.t.fajr)}, after a night that barely gets dark.</span>
              </div>
            </div>
          )}
          <p className="pn-note">{METHOD_NOTE}</p>
        </div>
      </div>
      <div className="container">
        <p className="pn-lead">Faith in Finland follows a sky that swings from <span lang="fi">kaamos</span> to the nightless night. Karamah is built for life here, at every hour<span className="pn">.</span></p>
      </div>
    </section>
  );
}
