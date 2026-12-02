// ===== EDIT EVERYTHING HERE =====
export const wedding = {
  groom: { name: 'Aarav', photo: '/images/img 3.png', bio: 'Son of Mr. & Mrs. Sharma. A calm soul with a big heart.' },
  bride: { name: 'Ananya', photo: '/images/img 2.png', bio: 'Daughter of Mr. & Mrs. Verma. Full of grace and laughter.' },
  tagline: 'Together with our families, we invite you to celebrate our wedding',
  dateLabel: '14 February 2027',
  date: '2027-02-14T11:00:00+05:30', // used by the countdown
  video: { src: '/images/video.mp4', poster: '/images/img 10.png' }, // put your MP4 at public/media/invitation.mp4
  music: '/media/music.mp3', // optional: public/media/music.mp3 (set '' to remove)
  welcome: {
    message: 'With the blessings of our families, we joyfully invite you to celebrate our wedding.',
    families: ['Mr. & Mrs. Sharma (Groom\u2019s parents)', 'Mr. & Mrs. Verma (Bride\u2019s parents)'],
  },
  // Delete any event you do not need. Icons: flower, palette, music, heart, sparkles
  events: [
    { name: 'Haldi', icon: 'flower', date: '12 February 2027', time: '10:00 AM', venue: 'Family Residence', text: 'A morning of turmeric, laughter and blessings.' },
    { name: 'Mehendi', icon: 'palette', date: '12 February 2027', time: '4:00 PM', venue: 'Family Residence', text: 'Henna, music and stories on our hands.' },
    { name: 'Sangeet', icon: 'music', date: '13 February 2027', time: '7:00 PM', venue: 'The Grand Banquet', text: 'An evening of song, dance and joy.' },
    { name: 'Wedding Ceremony', icon: 'heart', date: '14 February 2027', time: '11:00 AM', venue: 'The Royal Palace Lawns', text: 'The sacred vows and seven pheras.' },
    { name: 'Reception', icon: 'sparkles', date: '14 February 2027', time: '8:00 PM', venue: 'The Royal Palace Lawns', text: 'Dinner and celebration with all of you.' },
  ],
  gallery: ['/images/img 8.png', '/images/img 10.png', '/images/img 12.png', '/images/img 13.png', '/images/img 9.png', '/images/img 1.jpeg'],
  venue: { name: 'The Royal Palace Lawns', address: 'Palace Road, Jaipur, Rajasthan 302001' },
  // RSVP: add a WhatsApp number (country code, digits only) to receive replies. Leave '' for demo mode.
  rsvp: { whatsapp: '919337480061' },
  shareMessage: 'You are warmly invited to the wedding of Aarav & Ananya on 14 February 2027.',
  theme: { primary: '#5a0d18', primaryDeep: '#2a0509', accent: '#c9a24b', accentLight: '#e8c871', cream: '#fbf3e4', ink: '#2a0d10' },
};
