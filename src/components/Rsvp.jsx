import { useState } from 'react';
import { Send } from 'lucide-react';
import { wedding } from '../data/config';
import Reveal from './Reveal';
export default function Rsvp() {
  const num = wedding.rsvp.whatsapp.replace(/\D/g, '');
  const [f, setF] = useState({ name: '', guests: '1', attending: 'yes', message: '' });
  const [done, setDone] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    if (num) {
      const text = `RSVP for ${wedding.groom.name} & ${wedding.bride.name}\nName: ${f.name}\nAttending: ${f.attending === 'yes' ? 'Yes' : 'No'}\nGuests: ${f.guests}${f.message ? `\nMessage: ${f.message}` : ''}`;
      window.open(`https://wa.me/${num}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    }
    setDone(true);
  };
  return (
    <section className="section rsvp">
      <Reveal><h2 className="title">RSVP</h2></Reveal>
      <Reveal delay={0.1}>
        <form className="form" onSubmit={submit}>
          <label>Your name<input required value={f.name} onChange={set('name')} autoComplete="name" /></label>
          <label>Number of guests
            <select value={f.guests} onChange={set('guests')}>{[1, 2, 3, 4, 5, 6].map((n) => <option key={n}>{n}</option>)}</select>
          </label>
          <label>Will you attend?
            <select value={f.attending} onChange={set('attending')}><option value="yes">Joyfully accept</option><option value="no">Regretfully decline</option></select>
          </label>
          <label>Message (optional)<textarea rows="3" value={f.message} onChange={set('message')} /></label>
          <button className="btn" type="submit"><Send size={18} /> Send RSVP</button>
          {done && (
            <p className="note" role="status">
              {num ? 'WhatsApp opened with your reply. Please press send there to confirm.'
                : 'Demo mode: this form does not store or send replies yet. The host needs to add a WhatsApp number or a form service.'}
            </p>
          )}
        </form>
      </Reveal>
    </section>
  );
}
