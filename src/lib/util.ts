import type { Listing, DB, User, Visit } from './types';
import { GEO, SLOTS } from './seed';
import { folderPhotos, img, type Photo } from './images';
export const inr = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');
export const num = (n: number) => n.toLocaleString('en-IN');
export const sqft = (n: number) => num(n) + ' sq. ft.';
export const plural = (n: number, w: string) => `${num(n)} ${n === 1 ? w : w.endsWith('y') && !/[aeiou]y$/.test(w) ? w.slice(0, -1) + 'ies' : w + 's'}`;
export const months = (n: number) => plural(n, 'month');
export const psf = (l: { rent: number; area: number }) => { const v = l.rent / (l.area || 1); return '₹' + (v % 1 ? v.toFixed(1) : v); };
export const parse = (s: string) => new Date(s + 'T00:00:00');
export const day = (s: string | number, year = false) => new Date(typeof s === 'string' ? s + 'T00:00:00' : s).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', ...(year ? { year: 'numeric' } : {}) });
export const weekday = (s: string) => parse(s).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
export const clock = (t: number) => new Date(t).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' }).toUpperCase();
export const stamp = (t: number) => `${day(t)}, ${clock(t)}`;
export const ago = (t: number) => { const m = Math.round((Date.now() - t) / 6e4); if (m < 1) return 'Just now'; if (m < 60) return `${m} min ago`; if (m < 1440) return plural(Math.round(m / 60), 'hour') + ' ago'; if (m < 2880) return 'Yesterday'; return day(t); };
/** The same, for the middle of a sentence. Month names keep their capital. */
export const agoIn = (t: number) => ago(t).replace(/^(Just|Yest)/, (x) => x.toLowerCase());
export const todayIso = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
export const available = (l: Listing) => (l.from <= todayIso() ? 'Now' : day(l.from));
export const uid = (p = 'x') => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
export const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const COVER: Record<string, string> = { 'guindy-commercial-space': '1-exterior', 'ambattur-warehouse': '2-interior' };
export function photos(l: Listing): Photo[] {
  const base = [...(l.folder ? folderPhotos(l.folder, l.name, COVER[l.folder]) : []), ...l.uploads];
  if (!l.order.length) return base;
  return l.order.map((id) => base.find((p) => p.id === id)).filter(Boolean) as Photo[];
}
export const cover = (l: Listing) => photos(l)[0];
export const userOf = (db: DB, id: string) => db.users.find((u) => u.id === id) as User;
export const listingOf = (db: DB, id: string) => db.listings.find((l) => l.id === id) as Listing;
export const avatar = (u?: { id: string; photo?: boolean }) => (u && u.photo !== false ? img('profiles/' + u.id) : undefined);
export const initials = (n: string) => n.replace(/\./g, '').split(' ').filter(Boolean).slice(0, 2).map((x) => x[0]).join('').toUpperCase();
export const promoted = (db: DB, id: string) => db.promos.some((p) => p.listing === id && p.start <= Date.now() && p.end > Date.now());
export const maskPhone = (p: string) => '+91 ' + p.replace(/\D/g, '').slice(0, 2) + '••• ••' + p.replace(/\D/g, '').slice(-3);
export const maskEmail = (e: string) => { const [a, b] = e.split('@'); return a.slice(0, 2) + '•••@' + b; };
export const mask = (s: string) => (s.includes('@') ? maskEmail(s) : maskPhone(s));
// ---- search. Every word must match somewhere, so "Oragadam shed" finds "Oragadam Industrial Shed".
const ALIAS: Record<string, string[]> = { godown: ['warehouse', 'storage'], shop: ['shop', 'commercial'], showroom: ['commercial'], retail: ['commercial', 'shop'], car: ['parking'], vehicle: ['parking'], factory: ['shed', 'industrial'], sholinganallur: ['omr'], tnagar: ['t. nagar'], cowork: ['office'], locker: ['storage'] };
const STOP = new Set(['in', 'for', 'rent', 'at', 'the', 'near', 'a', 'to', 'space', 'spaces', 'chennai', 'with', 'and', 'of']);
const near = (a: string, b: string) => { if (Math.abs(a.length - b.length) > 1) return false; let i = 0, j = 0, e = 0; while (i < a.length && j < b.length) { if (a[i] === b[j]) { i++; j++; } else { if (++e > 1) return false; if (a.length > b.length) i++; else if (b.length > a.length) j++; else { i++; j++; } } } return e + (a.length - i) + (b.length - j) <= 1; };
/** close = look only at the name, type and area, to put the best matches first. */
export function matches(l: Listing, q: string, close = false) {
  const words = q.toLowerCase().replace(/t\.?\s*nagar/g, 'tnagar').replace(/[^a-z0-9×\s]/g, ' ').split(/\s+/).filter((w) => w && !STOP.has(w));
  const hay = (close ? [l.name, l.type, l.locality] : [l.name, l.type, l.locality, l.address, l.landmark, ...l.amenities]).join(' ').toLowerCase();
  const bag = hay.split(/[^a-z0-9×]+/);
  return words.every((w) => { const s = w.length > 4 && w.endsWith('s') ? w.slice(0, -1) : w; return hay.includes(s) || (ALIAS[s] || []).some((x) => hay.includes(x)) || (s.length >= 5 && bag.some((b) => b.length >= 5 && near(s, b))); });
}
export function suggest(db: DB, q: string) {
  const live = db.listings.filter((l) => l.status === 'Live'), k = q.trim().toLowerCase();
  if (!k) return [];
  const out: { label: string; sub: string; to: string }[] = [];
  const locs = [...new Set(live.map((l) => l.locality))], cats = [...new Set(live.map((l) => l.type))];
  locs.filter((x) => x.toLowerCase().includes(k)).slice(0, 3).forEach((x) => out.push({ label: x, sub: 'Area', to: `/explore?a=${encodeURIComponent(x)}` }));
  cats.filter((x) => x.toLowerCase().includes(k)).slice(0, 2).forEach((x) => out.push({ label: x, sub: 'Type of space', to: `/explore?t=${encodeURIComponent(x)}` }));
  live.filter((l) => matches(l, q)).slice(0, 4).forEach((l) => out.push({ label: l.name, sub: `${l.type} in ${l.locality}`, to: `/property/${l.id}` }));
  return out.slice(0, 7);
}
export const km = (a: [number, number], b: [number, number]) => { const r = Math.PI / 180, x = (b[1] - a[1]) * r * Math.cos(((a[0] + b[0]) / 2) * r), y = (b[0] - a[0]) * r; return Math.hypot(x, y) * 6371; };
export const place = (l: Listing): [number, number] => l.pt || GEO[l.locality] || GEO.Guindy;
// ---- visits
export function slotFree(db: DB, listing: string, date: string, slot: string, ignore = '') {
  if (!date || date < todayIso() || parse(date).getDay() === 0) return false;
  if (date === todayIso()) { const [t, ap] = slot.split(' '); let [h, m] = t.split(':').map(Number); if (ap === 'PM' && h < 12) h += 12; const n = new Date(); if (h * 60 + m <= n.getHours() * 60 + n.getMinutes() + 60) return false; }
  return !db.visits.some((v) => v.id !== ignore && v.listing === listing && v.status !== 'Cancelled' && v.status !== 'Completed' && ((v.date === date && v.slot === slot) || (v.alt?.date === date && v.alt.slot === slot)));
}
export const dayFree = (db: DB, listing: string, date: string, ignore = '') => SLOTS.some((s) => slotFree(db, listing, date, s, ignore));
export const visitWhen = (v: Visit) => `${weekday(v.date)}, ${v.slot}`;
// ---- rent estimate
export function estimate(l: Listing, area: number, n: number) {
  const part = l.partial ? Math.min(Math.max(area, l.minArea), l.area) : l.area, share = part / l.area;
  const rent = l.rent * share, maint = l.maint * share;
  return { area: part, rent, maint, deposit: l.deposit * share, total: (rent + maint) * n, share };
}
export function download(name: string, text: string, type = 'text/csv') { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + text], { type: type + ';charset=utf-8' })); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); }
export const csv = (rows: (string | number)[][]) => rows.map((r) => r.map((c) => { let s = String(c); if (/^[=+\-@]/.test(s)) s = "'" + s; return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; }).join(',')).join('\n');
export const emailOk = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s.trim());
export const phoneOk = (s: string) => /^[6-9]\d{9}$/.test(s.replace(/\D/g, '').replace(/^91(?=\d{10}$)/, ''));
export const pwRules = (p: string): [string, boolean][] => [['At least 8 characters', p.length >= 8], ['One capital letter', /[A-Z]/.test(p)], ['One number', /\d/.test(p)], ['One symbol, such as @ or #', /[^A-Za-z0-9]/.test(p)]];
