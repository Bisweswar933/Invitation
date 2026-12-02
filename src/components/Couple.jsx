import { motion } from 'framer-motion';
import { wedding } from '../data/config';
import Reveal from './Reveal';
export default function Couple() {
  return (
    <section className="section couple dark">
      <Reveal><h2 className="title">The Bride &amp; Groom</h2></Reveal>
      <div className="couple-grid">
        {[wedding.groom, wedding.bride].map((p, i) => (
          <Reveal key={p.name} delay={i * 0.15}>
            <motion.figure className="portrait" whileHover={{ y: -6 }} transition={{ duration: 0.4 }}>
              <div className="frame"><img src={p.photo} alt={`Portrait of ${p.name}`} loading="lazy" /></div>
              <figcaption><h3>{p.name}</h3><p>{p.bio}</p></figcaption>
            </motion.figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
