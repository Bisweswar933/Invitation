import { Navigation, MapPin } from 'lucide-react';
import { wedding } from '../data/config';
import Reveal from './Reveal';
export default function Venue() {
  const { name, address } = wedding.venue;
  const q = encodeURIComponent(`${name}, ${address}`);
  return (
    <section className="section venue dark">
      <Reveal><h2 className="title">Venue</h2></Reveal>
      <Reveal delay={0.1}>
        <p className="venue-name"><MapPin size={20} /> {name}</p>
        <p className="venue-addr">{address}</p>
      </Reveal>
      <Reveal delay={0.2} className="map-wrap">
        <iframe title="Wedding venue map" src={`https://www.google.com/maps?q=${q}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </Reveal>
      <Reveal delay={0.3}>
        <a className="btn" href={`https://www.google.com/maps/dir/?api=1&destination=${q}`} target="_blank" rel="noopener noreferrer"><Navigation size={18} /> Get Directions</a>
      </Reveal>
    </section>
  );
}
