import type { Listing } from '../lib/types';
import { inr, place } from '../lib/util';
import { cx } from './ui';
// A drawn map, not a live map service. Positions come from the area centres in the sample data.
const B = { n: 13.215, s: 12.785, w: 79.86, e: 80.32 };
const xy = ([a, o]: [number, number]) => ({ x: ((o - B.w) / (B.e - B.w)) * 100, y: ((B.n - a) / (B.n - B.s)) * 100 });
const ROADS: [number, number][][] = [[[13.21, 80.2], [13.148, 80.225], [13.098, 80.19], [13.007, 80.213], [12.95, 80.14], [12.81, 80.03]], [[13.047, 80.094], [13.038, 80.156], [13.007, 80.213]], [[12.967, 79.942], [13.047, 80.094], [13.07, 80.2], [13.08, 80.275]], [[12.836, 79.947], [12.967, 79.942]], [[13.0, 80.25], [12.965, 80.246], [12.901, 80.227], [12.81, 80.225]], [[13.12, 79.92], [13.115, 80.098], [13.114, 80.148], [13.098, 80.186], [13.08, 80.27]], [[12.836, 79.947], [12.92, 80.1], [12.979, 80.221]]];
const LAB: [string, number, number][] = [['Red Hills', 13.198, 80.175], ['Avadi', 13.13, 80.075], ['Ambattur', 13.131, 80.14], ['Sriperumbudur', 12.985, 79.92], ['Oragadam', 12.818, 79.925], ['Porur', 13.055, 80.135], ['Guindy', 12.99, 80.18], ['OMR', 12.885, 80.24], ['T. Nagar', 13.057, 80.225], ['Bay of Bengal', 12.94, 80.262]];
const line = (r: [number, number][]) => r.map((p) => { const q = xy(p); return `${q.x},${q.y}`; }).join(' ');
const label = (l: Listing) => (l.rent >= 1000 ? `₹${+(l.rent / 1000).toFixed(1)}k` : inr(l.rent));
export function SpaceMap({ items, on, pick, pin, setPin, h = 420, me }: { items?: Listing[]; on?: string; pick?: (id: string) => void; pin?: [number, number]; setPin?: (p: [number, number]) => void; h?: number; me?: [number, number] | null }) {
  // Prices that would cover each other move to the nearest free spot, so each one can be read and selected.
  const spots: { x: number; y: number }[] = [], free = (x: number, y: number) => x >= 9 && x <= 91 && y >= 5 && y <= 90 && !spots.some((q) => Math.abs(q.x - x) < 15.5 && Math.abs(q.y - y) < 8.5);
  items?.forEach((l) => { const p = xy(place(l)); let best = { x: Math.min(91, Math.max(9, p.x)), y: p.y }; search: for (let r = 0; r < 40; r += 1) for (let a = 0; a < 16; a++) { const x = p.x + Math.cos(a * Math.PI / 8) * r, y = p.y + Math.sin(a * Math.PI / 8) * r * 0.7; if (free(x, y)) { best = { x, y }; break search; } } spots.push(best); });
  const spread = (_: Listing, i: number) => ({ left: `${spots[i].x}%`, top: `${spots[i].y}%` });
  const move = (dx: number, dy: number) => pin && setPin?.([Math.min(B.n, Math.max(B.s, pin[0] - dy * 0.004)), Math.min(B.e, Math.max(B.w, pin[1] + dx * 0.004))]);
  return <div className="map" style={{ height: h }} role="group" aria-label="Drawn map of Chennai">
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" onClick={(e) => { if (!setPin) return; const r = e.currentTarget.getBoundingClientRect(); setPin([B.n - ((e.clientY - r.top) / r.height) * (B.n - B.s), B.w + ((e.clientX - r.left) / r.width) * (B.e - B.w)]); }}>
      <rect width="100" height="100" style={{ fill: 'var(--m0)' }} /><path d="M100 0H95L93 18 90 34 88 52 86 70 83 100H100Z" style={{ fill: 'var(--m1)' }} />
      <ellipse cx="66" cy="8" rx="5" ry="4" style={{ fill: 'var(--m1)' }} /><ellipse cx="45" cy="38" rx="4" ry="3" style={{ fill: 'var(--m1)' }} />
      {ROADS.map((r, i) => <polyline key={i} points={line(r)} fill="none" style={{ stroke: 'var(--m2)' }} strokeWidth="5" vectorEffect="non-scaling-stroke" />)}{ROADS.map((r, i) => <polyline key={'w' + i} points={line(r)} fill="none" style={{ stroke: 'var(--m3)' }} strokeWidth="3" vectorEffect="non-scaling-stroke" />)}
    </svg>
    {LAB.map(([t, a, o]) => { const p = xy([a, o]); return <span key={t} className="mlab" aria-hidden="true" style={{ left: `${Math.min(Math.max(p.x, 15), 86)}%`, top: `${p.y}%` }}>{t}</span>; })}
    {me && <span className="mme" style={{ left: `${xy(me).x}%`, top: `${xy(me).y}%` }} title="Your chosen area" />}
    {items?.map((l, i) => pick ? <button type="button" key={l.id} className={cx('mpin', on === l.id && 'on')} style={spread(l, i)} aria-pressed={on === l.id} aria-label={`${label(l)} a month, ${l.name}`} onClick={() => pick(l.id)}>{label(l)}</button> : <span key={l.id} className="mdot" style={spread(l, i)} />)}
    {pin && <button type="button" className="mdot mv" style={{ left: `${xy(pin).x}%`, top: `${xy(pin).y}%` }} aria-label="Map pin. Use the arrow keys to move it." onKeyDown={(e) => { const m = ({ ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] } as any)[e.key]; if (m) { e.preventDefault(); move(m[0], m[1]); } }} />}
    <span className="mnote">Drawn sample map</span>
  </div>;
}
