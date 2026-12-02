import { wedding } from '../data/config';
import Reveal from './Reveal';
import Ornament from './Ornament';
export default function Welcome() {
  const { welcome, groom, bride } = wedding;
  return (
    <section className="section welcome">
      <Reveal><Ornament /></Reveal>
      <Reveal delay={0.1}><p className="lead">{welcome.message}</p></Reveal>
      <Reveal delay={0.2}><h2 className="script">{groom.name} &amp; {bride.name}</h2></Reveal>
      <Reveal delay={0.3}>
        <ul className="families">{welcome.families.map((f) => <li key={f}>{f}</li>)}</ul>
      </Reveal>
    </section>
  );
}
