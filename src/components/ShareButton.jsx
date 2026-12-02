import { Share2 } from 'lucide-react';
import { wedding } from '../data/config';
import Reveal from './Reveal';
export default function ShareButton() {
  const share = () => window.open(`https://wa.me/?text=${encodeURIComponent(`${wedding.shareMessage}\n${window.location.href}`)}`, '_blank', 'noopener');
  return (
    <section className="section share">
      <Reveal>
        <p className="lead">Know someone who should be here?</p>
        <button className="btn" onClick={share}><Share2 size={18} /> Share Invitation on WhatsApp</button>
      </Reveal>
    </section>
  );
}
