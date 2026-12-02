import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { wedding } from '../data/config';
import Reveal from './Reveal';
export default function Gallery() {
  const imgs = wedding.gallery; const n = imgs.length;
  const [i, setI] = useState(null);
  const go = useCallback((d) => setI((x) => (x + d + n) % n), [n]);
  useEffect(() => {
    if (i === null) return;
    const h = (e) => { if (e.key === 'Escape') setI(null); if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); };
    window.addEventListener('keydown', h); return () => window.removeEventListener('keydown', h);
  }, [i, go]);
  if (!n) return null;
  return (
    <section className="section gallery">
      <Reveal><h2 className="title">Our Moments</h2></Reveal>
      <div className="gallery-grid">
        {imgs.map((src, k) => (
          <Reveal key={src} delay={(k % 3) * 0.08}>
            <button className="thumb" onClick={() => setI(k)} aria-label={`Open photo ${k + 1}`}>
              <img src={src} alt={`Wedding moment ${k + 1}`} loading="lazy" />
            </button>
          </Reveal>
        ))}
      </div>
      <AnimatePresence>
        {i !== null && (
          <motion.div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setI(null)}>
            <button className="lb-btn lb-close" onClick={() => setI(null)} aria-label="Close"><X /></button>
            <button className="lb-btn lb-prev" onClick={(e) => { e.stopPropagation(); go(-1); }} aria-label="Previous photo"><ChevronLeft /></button>
            <AnimatePresence mode="wait">
              <motion.img key={i} src={imgs[i]} alt={`Wedding moment ${i + 1}`} onClick={(e) => e.stopPropagation()}
                initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} />
            </AnimatePresence>
            <button className="lb-btn lb-next" onClick={(e) => { e.stopPropagation(); go(1); }} aria-label="Next photo"><ChevronRight /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
