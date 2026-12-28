// Prayer times for Helsinki, calculated in the browser (no outside service).
// Method: Muslim World League angles with the "seventh of the night" rule, which
// is the usual way to handle Finland's very short summer nights. These are for
// illustration; people should follow their own mosque's timetable.
import { CalculationMethod, Coordinates, HighLatitudeRule, PrayerTimes } from 'adhan';

export const HELSINKI = { lat: 60.1699, lng: 24.9384, tz: 'Europe/Helsinki' };
export const METHOD_NOTE = 'Calculated for Helsinki with the Muslim World League method and the seventh-of-the-night rule. Please follow your own mosque’s timetable.';

const coords = new Coordinates(HELSINKI.lat, HELSINKI.lng);
const params = (() => {
  const p = CalculationMethod.MuslimWorldLeague();
  p.highLatitudeRule = HighLatitudeRule.recommended(coords);
  return p;
})();

export const PRAYERS = [
  { key: 'fajr', name: 'Fajr', ar: 'الفجر' },
  { key: 'sunrise', name: 'Sunrise', ar: 'الشروق' },
  { key: 'dhuhr', name: 'Dhuhr', ar: 'الظهر' },
  { key: 'asr', name: 'Asr', ar: 'العصر' },
  { key: 'maghrib', name: 'Maghrib', ar: 'المغرب' },
  { key: 'isha', name: 'Isha', ar: 'العشاء' },
];

export function timesFor(date = new Date()) {
  return new PrayerTimes(coords, date, params);
}

export function fmt(d) {
  return d.toLocaleTimeString('en-GB', { timeZone: HELSINKI.tz, hour: '2-digit', minute: '2-digit' });
}

// Which part of the day it is in Helsinki now, and what comes next.
export function now(date = new Date()) {
  const t = timesFor(date);
  const list = PRAYERS.map((p) => ({ ...p, at: t[p.key] }));
  let current = null;
  for (const p of list) if (p.at <= date) current = p;
  let next = list.find((p) => p.at > date);
  if (!next) {
    const tomorrow = timesFor(new Date(date.getTime() + 864e5));
    next = { ...PRAYERS[0], at: tomorrow.fajr };
  }
  if (!current) current = { ...PRAYERS[5], at: null }; // after midnight, before Fajr: still night
  // The four parts of the day used across the site (matches the scroll journey).
  const period = { fajr: 0, sunrise: 1, dhuhr: 1, asr: 2, maghrib: 2, isha: 3 }[current.key];
  return { list, current, next, period };
}

// Next midsummer and midwinter, to show how far the times swing in Finland.
export function extremes(date = new Date()) {
  const y = date.getUTCFullYear();
  const pick = (m, d) => {
    let x = new Date(Date.UTC(y, m, d, 12));
    if (x < date) x = new Date(Date.UTC(y + 1, m, d, 12));
    return x;
  };
  const summer = pick(5, 21);
  const winter = pick(11, 21);
  return { summer: { date: summer, t: timesFor(summer) }, winter: { date: winter, t: timesFor(winter) } };
}
