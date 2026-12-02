import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { wedding } from '../data/config';
import Ornament from './Ornament';

export default function Hero() {
  const { groom, bride, video, tagline, dateLabel } = wedding;
  const ref = useRef(null);
  const secRef = useRef(null);
  const reduce = useReducedMotion();
  // Scroll-linked zoom + parallax: video slowly zooms and drifts, text rises and fades
  const { scrollYProgress } = useScroll({ target: secRef, offset: ['start start', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.3]);
  const y = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '18%']);
  const cY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '35%']);
  const cOp = useTransform(scrollYProgress, [0, 0.7], [1, reduce ? 1 : 0]);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => { ref.current?.play().catch(() => {}); }, []); // muted autoplay only
  const togglePlay = () => { const v = ref.current; if (!v) return; v.paused ? v.play().catch(() => {}) : v.pause(); };
  const toggleMute = () => { const v = ref.current; if (!v) return; v.muted = !v.muted; setMuted(v.muted); };

  return (
    <section ref={secRef} className="hero" aria-label="Wedding invitation">
      <motion.div className="hero-media" style={{ scale, y }}>
      {!failed ? (
        <video ref={ref} className="hero-video" src={video.src} poster={video.poster} muted loop playsInline
          preload="metadata" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setFailed(true)} />
      ) : (<img className="hero-video" src={video.poster} alt="" />)}
      </motion.div>
      <div className="hero-overlay" />
      <motion.div className="hero-content" style={{ y: cY, opacity: cOp }}>
        <motion.p className="hero-small" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 1 }}>
          Shree Ganeshaya Namah
        </motion.p>
        <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 1.1 }}>
          <span>{groom.name}</span><em>&amp;</em><span>{bride.name}</span>
        </motion.h1>
        <motion.div initial={{ opacity: 0, scaleX: 0.4 }} animate={{ opacity: 1, scaleX: 1 }} transition={{ delay: 1.2, duration: 1 }}>
          <Ornament light />
        </motion.div>
        <motion.p className="hero-tag" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 1 }}>{tagline}</motion.p>
        <motion.p className="hero-date" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8, duration: 1 }}>{dateLabel}</motion.p>
      </motion.div>
      {!failed && (
        <div className="hero-controls">
          <button onClick={togglePlay} aria-label={playing ? 'Pause video' : 'Play video'}>{playing ? <Pause size={20} /> : <Play size={20} />}</button>
          <button onClick={toggleMute} aria-label={muted ? 'Unmute video' : 'Mute video'}>{muted ? <VolumeX size={20} /> : <Volume2 size={20} />}</button>
        </div>
      )}
    </section>
  );
}
