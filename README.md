# Wedding Invitation Website (React + Vite)

## Run locally
```
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```
Needs Node.js 18+.

## Replace photos, video, music
- Groom / bride photos: put files in `public/images/`, then set `photo` in `src/data/config.js` (e.g. `/images/groom.jpg`). Portrait 4:5 photos work best.
- Gallery: add images to `public/images/` and list them in `gallery`.
- Video: save as `public/media/invitation.mp4` (H.264, under ~15 MB for fast WhatsApp opening). Replace the poster image path in `video.poster`.
- Music: save as `public/media/music.mp3`. Set `music: ''` to remove the button.

## Change names, dates, colors, events
All in `src/data/config.js`: names, bios, family text, `date` (drives the countdown), events (delete the ones you do not need), venue and address (map and directions use it), share message, and `theme` colors.

## RSVP (important)
There is no backend, so RSVP replies are NOT stored. If you set `rsvp.whatsapp` (country code + number, digits only), the form opens WhatsApp with the reply pre-filled and the guest presses send. Without a number it runs in demo mode and says so. For stored replies, connect a form service such as Formspree or Google Forms.

## Deploy to Vercel
1. Push this folder to a GitHub repo.
2. On vercel.com: Add New, Project, import the repo.
3. Preset: Vite (build `npm run build`, output `dist`), then Deploy.
4. Send the Vercel link to guests; the Share button also sends the live link on WhatsApp.
