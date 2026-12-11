// Mengisi data awal Firestore (settings/main, dan event/main untuk Tenant Award) TANPA membuat/menyentuh akun. Aman diulang: hanya membuat dokumen yang belum ada.
// Pakai:  npm run seed
import { initializeApp, cert } from 'firebase-admin/app'
import { getFirestore } from 'firebase-admin/firestore'

const projectId = (process.env.FB_PROJECT_ID || '').trim(), clientEmail = (process.env.FB_CLIENT_EMAIL || '').trim()
const privateKey = (process.env.FB_PRIVATE_KEY || '').trim().replace(/^["']|["']$/g, '').replace(/\\n/g, '\n')
if (!projectId || !clientEmail || !privateKey) { console.error('Isi FB_PROJECT_ID, FB_CLIENT_EMAIL, dan FB_PRIVATE_KEY di file .env terlebih dahulu.'); process.exit(1) }
const db = getFirestore(initializeApp({ credential: cert({ projectId, clientEmail, privateKey }) }))
const ts = new Date().toISOString()
async function buatBila(path, data) { const r = db.doc(path); if ((await r.get()).exists) return console.log(`- ${path}: sudah ada, dilewati`); await r.set(data); console.log(`+ ${path}: dibuat`) }
await buatBila('event/main', {
  id: 'main', event_name: 'Industropolis Batang Tenant Excellence Awards 2026', subtitle: 'Gala Dinner',
  description: 'Gala dinner and awards presentation honouring tenant excellence across five categories.',
  event_date: '2026-12-11', start_time: '17:30', end_time: '21:30', venue_name: 'Nusantara Ballroom',
  venue_address: 'Marketing Gallery, Level 2\nKawasan Industri Terpadu Batang', google_maps_url: null, logo_url: null, banner_url: null,
  programme: [
    { time: '5:30–6:30 PM', title: 'Registration & Networking', desc: 'Welcome drinks and photo booth' },
    { time: '6:30–7:05 PM', title: 'Opening Performance & Ceremony', desc: 'Batik Gringsing dance and Indonesia Raya' },
    { time: '7:05–7:35 PM', title: 'Brand Introduction & Opening Remarks', desc: 'Corporate profile video and remarks by the President Director' },
    { time: '7:35–8:25 PM', title: 'Awards Presentation', desc: 'Nominee announcements and trophy presentations across five categories', highlight: true },
    { time: '8:25–8:35 PM', title: 'Group Photo', desc: 'Award winners, Board of Directors and judging panel' },
    { time: '8:35–9:20 PM', title: 'Gala Dinner & Entertainment', desc: 'Live acoustic music and guest performance' },
    { time: '9:20–9:30 PM', title: 'Closing & Networking', desc: 'Closing remarks and informal networking' },
  ], created_at: ts, updated_at: ts })
await buatBila('settings/main', { mail_from_name: 'Industropolis Batang Tenant Excellence Awards', mail_delay_seconds: 20, wa_enabled: true, wa_send_image: true, wa_delay_seconds: 5, usb_scan_suffix: 'enter', updated_at: ts })
console.log('Selesai.')
