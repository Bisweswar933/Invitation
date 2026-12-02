import { motion } from 'framer-motion';
import { Flower2, Palette, Music, Heart, Sparkles, CalendarDays, Clock, MapPin } from 'lucide-react';
import { wedding } from '../data/config';
import Reveal from './Reveal';
const icons = { flower: Flower2, palette: Palette, music: Music, heart: Heart, sparkles: Sparkles };
export default function Events() {
  if (!wedding.events.length) return null;
  return (
    <section className="section events">
      <Reveal><h2 className="title">Wedding Celebrations</h2></Reveal>
      <div className="events-grid">
        {wedding.events.map((e, i) => {
          const Icon = icons[e.icon] || Sparkles;
          return (
            <Reveal key={e.name} delay={(i % 3) * 0.1}>
              <motion.article className="event" whileHover={{ y: -6 }} transition={{ duration: 0.3 }}>
                <span className="event-icon"><Icon size={26} /></span>
                <h3>{e.name}</h3>
                <p className="event-text">{e.text}</p>
                <ul>
                  <li><CalendarDays size={16} />{e.date}</li>
                  <li><Clock size={16} />{e.time}</li>
                  <li><MapPin size={16} />{e.venue}</li>
                </ul>
              </motion.article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
