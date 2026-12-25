import { useEffect } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ChevronRight, Heart, Home, LayoutGrid, Map as MapIcon, MessageSquare, Plus, Scale, Search, type LucideIcon } from 'lucide-react';
import { useStore } from '../lib/store';
import { useGate } from '../lib/gate';
import { slug } from '../lib/util';
import { onMap, useVersion } from '../lib/versions';
import { cx } from './ui';

// Ways to move around that some versions use instead of the menu in the header.
type Page = [string, string, string];
const GUEST: Page[] = [['Start', '/', 'Search and featured spaces'], ['Find a space', '/explore', 'Every space, with filters and a map'], ['How it works', '/how-it-works', 'Four steps, for both sides'], ['For partners', '/for-partners', 'List your space for free'], ['Pricing', '/pricing', 'What is free and what is not'], ['Help', '/help', 'Answers and support']];
const USER: Page[] = [['Home', '/home', 'Your next visit and news'], ['Explore', '/explore', 'Every space, with filters and a map'], ['Saved', '/saved', 'Spaces you kept'], ['Activity', '/activity', 'Enquiries and visits'], ['Messages', '/messages', 'Talk to owners'], ['Account', '/account', 'Your details']];
const usePages = () => (useStore().user ? USER : GUEST);
const NAMES: Record<string, string> = { explore: 'Explore', property: 'Explore', compare: 'Compare', saved: 'Saved', activity: 'Activity', messages: 'Messages', account: 'Account', notifications: 'Notifications', help: 'Help', support: 'Support', faq: 'Questions', pricing: 'Pricing', about: 'About', terms: 'Terms', privacy: 'Privacy', refunds: 'Refunds', cookies: 'Cookies', report: 'Report a problem' };
/** Hierarchical: where this page sits, from the top down. */
function Crumbs() {
  const { db, user } = useStore(), loc = useLocation(), [q] = useSearchParams(), seg = loc.pathname.split('/').filter(Boolean), out: [string, string][] = [[user ? 'Home' : 'Spacely', user ? '/home' : '/']];
  if (seg[0] && seg[0] !== 'home') out.push([NAMES[seg[0]] || (seg[0][0].toUpperCase() + seg[0].slice(1)).replace(/-/g, ' '), seg[0] === 'property' ? '/explore' : '/' + seg[0]]);
  if (seg[0] === 'property') { const l = db.listings.find((x) => x.id === seg[1]); if (l) out.push([l.locality, '/explore?a=' + encodeURIComponent(l.locality)], [l.type, '/explore?t=' + encodeURIComponent(l.type)], [l.name, loc.pathname]); }
  if (seg[0] === 'explore') { if (q.get('a')) out.push([q.get('a')!.replace(/,/g, ', '), '']); if (q.get('t')) out.push([q.get('t')!.replace(/,/g, ', '), '']); }
  return <nav className="mcr" aria-label="You are here"><ol className="w">{out.map(([t, to], i) => <li key={t + i}>{i > 0 && <ChevronRight size={14} aria-hidden="true" />}{i === out.length - 1 || !to ? <span aria-current={i === out.length - 1 ? 'page' : undefined}>{t}</span> : <Link to={to}>{t}</Link>}</li>)}</ol></nav>;
}
/** Hub and spoke: every section starts from one place and goes back to it. */
export function Hub() { const p = usePages(), at = useLocation().pathname; return <nav className="w mhb" aria-label="Sections"><ul>{p.filter((x) => x[1] !== at).map(([t, to, s]) => <li key={to}><Link to={to} className={'h-' + slug(t)}><b>{t}</b><span>{s}</span></Link></li>)}</ul></nav>; }
const Spoke = () => { const { user } = useStore(); return <nav className="w mbk1" aria-label="Back"><Link to={user ? '/home' : '/'}><LayoutGrid size={18} aria-hidden="true" />All sections</Link></nav>; };
/** Swipe left or right for the next main page. The same moves are on buttons for a mouse and the keyboard. */
function Swipe() {
  const p = usePages(), nav = useNavigate(), at = p.findIndex((x) => x[1] === useLocation().pathname), i = at < 0 ? 1 : at, a = p[i - 1], b = p[i + 1];
  useEffect(() => {
    let x = 0, y = 0, on = false; const m = document.getElementById('main'); if (!m) return;
    const dn = (e: TouchEvent) => { const t = e.target as HTMLElement; on = e.touches.length === 1 && !t.closest('.trk,.cir,.qk,.map,input,select,textarea,.areas,.tiles,.seg,.thb,.main1'); x = e.touches[0].clientX; y = e.touches[0].clientY; };
    const up = (e: TouchEvent) => { if (!on) return; const dx = e.changedTouches[0].clientX - x, dy = e.changedTouches[0].clientY - y; if (Math.abs(dx) > 90 && Math.abs(dx) > Math.abs(dy) * 2) { const to = dx < 0 ? b : a; if (to) nav(to[1]); } };
    m.addEventListener('touchstart', dn, { passive: true }); m.addEventListener('touchend', up, { passive: true }); return () => { m.removeEventListener('touchstart', dn); m.removeEventListener('touchend', up); };
  }, [a?.[1], b?.[1]]);
  return <nav className="msw" aria-label="Main">{a ? <Link to={a[1]}><ArrowLeft size={18} aria-hidden="true" />{a[0]}</Link> : <span />}<ol>{p.map(([t, to], k) => <li key={to}><Link to={to} aria-label={t} title={t} aria-current={k === i ? 'page' : undefined} className={cx(k === i && 'on')} /></li>)}</ol>{b ? <Link to={b[1]}>{b[0]}<ArrowRight size={18} aria-hidden="true" /></Link> : <span />}</nav>;
}
/** Contextual: the actions change with the page. */
function Context() {
  const { db, user, act, toast } = useStore(), { need } = useGate(), loc = useLocation(), nav = useNavigate(), [q, setQ] = useSearchParams(), map = onMap(q, useVersion()), id = loc.pathname.match(/^\/property\/(.+)/)?.[1], l = db.listings.find((x) => x.id === id && x.status === 'Live');
  const flip = (k: string, v: string) => setQ((o) => { const n = new URLSearchParams(o); if (n.get(k) === v) n.delete(k); else n.set(k, v); return n; }, { replace: true, preventScrollReset: true });
  const B = ({ t, I, on, go }: { t: string; I: LucideIcon; on?: boolean; go: () => void }) => <button type="button" aria-pressed={on} className={cx(on && 'on')} onClick={go}><I size={20} aria-hidden="true" />{t}</button>;
  const saved = !!user && !!l && !!db.saved[user.id]?.includes(l.id);
  return <div className="mcx" role="group" aria-label="Actions for this page"><B t="Home" I={Home} go={() => nav(user ? '/home' : '/')} />{l ? <><B t={saved ? 'Saved' : 'Save'} I={Heart} on={saved} go={() => (saved ? act.toggleSave(user!.id, l.id) : need('save', l.id))} /><B t="Compare" I={Scale} on={db.compare.includes(l.id)} go={() => { if (db.compare.length > 2 && !db.compare.includes(l.id)) toast('You can compare three spaces. Remove one first.'); else act.compare(l.id); }} /><B t="Send enquiry" I={MessageSquare} go={() => need('enquiry', l.id)} /></>
    : loc.pathname === '/explore' ? <><B t="Map" I={MapIcon} on={map} go={() => flip('view', map ? 'list' : 'map')} /><B t="Free now" I={Search} on={q.get('av') === 'now'} go={() => flip('av', 'now')} /><B t="Lowest rent" I={LayoutGrid} on={q.get('sort') === 'low'} go={() => flip('sort', 'low')} /></> : <><B t="Explore" I={Search} go={() => nav('/explore')} /><B t="Map" I={MapIcon} go={() => nav('/explore?view=map')} /><B t="List your space" I={Plus} go={() => need('list')} /></>}</div>;
}
/** The extra menu for this version, if it has one. `top` is above the page, the rest floats over it. */
export function VMenu({ top, hero }: { top?: boolean; hero?: boolean }) {
  const m = useVersion().menu, { db } = useStore(), { pathname } = useLocation();
  if (top) return hero ? null : m === 'crumb' ? <Crumbs /> : m === 'hub' ? (pathname === '/home' ? null : <Spoke />) : null;
  if (m === 'gesture') return <Swipe />;
  return m === 'context' && !db.compare.length ? <Context /> : null;
}
