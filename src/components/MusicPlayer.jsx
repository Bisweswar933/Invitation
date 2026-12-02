import { useRef, useState } from 'react';
import { Music, Pause } from 'lucide-react';
import { wedding } from '../data/config';
export default function MusicPlayer() {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  const [missing, setMissing] = useState(false);
  if (!wedding.music) return null;
  const toggle = () => {
    const a = ref.current; if (!a) return;
    if (a.paused) a.play().then(() => setOn(true)).catch(() => {}); else { a.pause(); setOn(false); }
  };
  return (
    <>
      <audio ref={ref} src={wedding.music} loop preload="none" onError={() => setMissing(true)} />
      {!missing && (
        <button className={`music-btn ${on ? 'on' : ''}`} onClick={toggle} aria-label={on ? 'Pause music' : 'Play music'} aria-pressed={on}>
          {on ? <Pause size={20} /> : <Music size={20} />}
        </button>
      )}
    </>
  );
}
