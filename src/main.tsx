import { createRoot } from 'react-dom/client'
import './index.css'

// Halaman undangan tamu dimuat ringan: tanpa Firebase, Auth, atau kode dashboard (jauh lebih cepat di HP/jaringan lambat).
const root = createRoot(document.getElementById('root')!)
const golfUrl = (import.meta.env.VITE_GOLF_URL || '').trim().replace(/\/$/, '')
if (/^\/golf(\/|$)/.test(location.pathname)) {
  // Golf sudah dipindah ke website sendiri: tautan lama /golf/... diteruskan ke sana.
  if (golfUrl && golfUrl !== location.origin) location.replace(golfUrl + location.pathname + location.search)
  else root.render(<p className="p-8 text-center text-slate-600">The golf invitation has moved. Please contact the IBEX 2026 Committee.</p>)
} else if (/^\/undangan\/[^/]+\/?$/.test(location.pathname)) {
  void import('./PublicApp').then(m => root.render(<m.default />))
} else {
  void import('./AdminApp').then(m => root.render(<m.default />))
}
