import { useEffect } from 'react';
import { wedding } from './data/config';
import Hero from './components/Hero';
import Welcome from './components/Welcome';
import Couple from './components/Couple';
import Events from './components/Events';
import Countdown from './components/Countdown';
import Gallery from './components/Gallery';
import Venue from './components/Venue';
import Rsvp from './components/Rsvp';
import ShareButton from './components/ShareButton';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  useEffect(() => {
    const s = document.documentElement.style;
    const t = wedding.theme;
    s.setProperty('--primary', t.primary); s.setProperty('--primary-deep', t.primaryDeep);
    s.setProperty('--accent', t.accent); s.setProperty('--accent-light', t.accentLight);
    s.setProperty('--cream', t.cream); s.setProperty('--ink', t.ink);
    document.title = `${wedding.groom.name} & ${wedding.bride.name} | Wedding Invitation`;
  }, []);
  return (
    <>
      <MusicPlayer />
      <main>
        <Hero /><Welcome /><Couple /><Events /><Countdown /><Gallery /><Venue /><Rsvp /><ShareButton />
      </main>
      <footer className="footer">{wedding.groom.name} &amp; {wedding.bride.name} &middot; {wedding.dateLabel}</footer>
    </>
  );
}
