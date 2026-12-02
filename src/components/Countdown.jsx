import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { wedding } from '../data/config';
import Reveal from './Reveal';
const calc = () => {
  const d = new Date(wedding.date).getTime() - Date.now();
  if (Number.isNaN(d) || d <= 0) return null;
  return { Days: Math.floor(d / 864e5), Hours: Math.floor(d / 36e5) % 24, Minutes: Math.floor(d / 6e4) % 60, Seconds: Math.floor(d / 1e3) % 60 };
};
export default function Countdown() {
  const [t, setT] = useState(calc);
  useEffect(() => { const id = setInterval(() => setT(calc()), 1000); return () => clearInterval(id); }, []);
  return (
    <section className="section countdown dark">
      <Reveal><h2 className="title">Counting Down</h2></Reveal>
      {t ? (
        <div className="count-grid" role="timer" aria-live="off">
          {Object.entries(t).map(([label, v]) => (
            <div className="count-box" key={label}>
              <AnimatePresence mode="popLayout">
                <motion.strong key={v} initial={{ y: -14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 14, opacity: 0 }} transition={{ duration: 0.3 }}>
                  {String(v).padStart(2, '0')}
                </motion.strong>
              </AnimatePresence>
              <span>{label}</span>
            </div>
          ))}
        </div>
      ) : (<p className="lead light">The celebration has begun. Thank you for being part of our day.</p>)}
    </section>
  );
}
