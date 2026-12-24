import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Heart, Scale, Zap } from 'lucide-react';
import { useStore } from '../lib/store';
import { useGate } from '../lib/gate';
import type { Listing } from '../lib/types';
import { available, cover, inr, promoted, psf, sqft } from '../lib/util';
import { useVersion } from '../lib/versions';
import { Badge, Btn, Pic, cx } from './ui';

export function Save({ l, label }: { l: Listing; label?: boolean }) {
  const { db, user, act, toast } = useStore(), { need } = useGate(), on = !!user && !!db.saved[user.id]?.includes(l.id);
  const click = () => { if (!user || !on) return need('save', l.id); act.toggleSave(user.id, l.id); toast(`Removed ${l.name} from Saved.`, () => act.toggleSave(user.id, l.id)); };
  if (label) return <button type="button" className="btn sec hsv" aria-pressed={on} onClick={click}><Heart size={18} aria-hidden="true" />{on ? 'Saved' : 'Save'}</button>;
  return <button type="button" className="heart" aria-pressed={on} aria-label={`Save ${l.name}`} title={on ? 'Remove from Saved' : 'Save'} onClick={click}><Heart size={20} aria-hidden="true" /></button>;
}
export function Compare({ l, label }: { l: Listing; label?: boolean }) {
  const { db, act, open, toast } = useStore(), on = db.compare.includes(l.id);
  const click = () => { if (!on && db.compare.length > 2) return open({ kind: 'swap', id: l.id }); act.compare(l.id); if (!on) toast(`Added to Compare. ${db.compare.length + 1} of 3 chosen.`); };
  return <button type="button" className={label ? 'btn sec cmpb' : 'cmpb link2'} aria-pressed={on} aria-label={`${on ? 'In Compare' : 'Compare'}: ${l.name}`} onClick={click}><Scale size={18} aria-hidden="true" />{on ? 'In Compare' : 'Compare'}</button>;
}
export function Tags({ l }: { l: Listing }) { const { db } = useStore(); return <>{l.status !== 'Live' ? <Badge np>Unavailable</Badge> : promoted(db, l.id) && <Badge np>Promoted</Badge>}</>; }
const free = (l: Listing) => (l.status !== 'Live' ? 'Not available now' : available(l) === 'Now' ? 'Free now' : `Free from ${available(l)}`);
/** Versions differ in where the rent goes: on the photo, or with the text. */
const onPhoto = (c: string) => c === 'over' || c === 'tall';
const Rent = ({ l }: { l: Listing }) => (onPhoto(useVersion().card) ? null : <p className="prl"><span className="big">{inr(l.rent)}</span> <span className="mut">a month</span></p>);
const Shot = ({ l }: { l: Listing }) => { const over = onPhoto(useVersion().card); return <div className="im"><Link to={'/property/' + l.id} tabIndex={-1} aria-hidden="true" className="iml"><Pic src={cover(l)?.src} /></Link><div className="bs"><Tags l={l} /></div><Save l={l} />{over && <p className="tagp"><span className="big">{inr(l.rent)}</span> a month</p>}</div>; };
/** Photo first, with the rent on it. Used in every row of spaces. */
export function VCard({ l, foot, tag: H = 'h3' }: { l: Listing; foot?: React.ReactNode; tag?: 'h2' | 'h3' }) {
  return <article className="vc"><Shot l={l} /><div className="bd"><Rent l={l} /><H className="nm"><Link to={'/property/' + l.id}>{l.name}</Link></H><p className="s"><b>{sqft(l.area)}</b><span className="mut"> at {psf(l)} per sq. ft.</span></p><p className="s mut">{l.type} in {l.locality}</p><div className="vf0"><span className="row g6 s">{l.verified ? <Badge>Verified</Badge> : <span className="mut">{free(l)}</span>}</span><Compare l={l} /></div>{foot}</div></article>;
}
export function HCard({ l, tag: H = 'h3', sel }: { l: Listing; tag?: 'h2' | 'h3'; sel?: boolean }) {
  const { user } = useStore(), { need } = useGate();
  return <article className={cx('hc', sel && 'sel')}><Shot l={l} /><div className="bd"><Rent l={l} /><div className="row sp g8 top"><H className="nm f1"><Link to={'/property/' + l.id}>{l.name}</Link></H>{l.verified && <Badge>Verified</Badge>}</div><p className="s mut">{l.type} in {l.locality}</p>
    <dl className="fx"><div><dt>Area</dt><dd>{sqft(l.area)}</dd></div><div><dt>Per sq. ft.</dt><dd>{psf(l)}</dd></div><div><dt>Free from</dt><dd>{available(l)}</dd></div></dl>
    <div className="ftr"><Compare l={l} /><span className="f1" />{user?.id === l.owner ? <Btn kind="sec" size="sm" to="/partner/listings">Manage listing</Btn> : <Btn size="sm" onClick={() => need('enquiry', l.id)}>Send enquiry</Btn>}</div></div></article>;
}
/** One row that slides sideways. The arrows move it by a screen; touch and the keyboard work as usual. */
export function Rail({ t, p, to, l = 'See all', children }: { t: string; p?: string; to?: string; l?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null), [e, setE] = useState({ a: true, b: false });
  const see = () => { const x = ref.current; if (x) setE({ a: x.scrollLeft < 8, b: x.scrollLeft + x.clientWidth > x.scrollWidth - 8 }); };
  useEffect(() => { see(); addEventListener('resize', see); return () => removeEventListener('resize', see); }, []);
  const go = (k: number) => ref.current?.scrollBy({ left: k * ref.current.clientWidth * 0.85, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  return <section className="rail"><div className="row sp g16 sh"><div><h2>{t}</h2>{p && <p className="mut">{p}</p>}</div><div className="row g8">{to && <Link className="link nw tap" to={to}>{l}</Link>}{!(e.a && e.b) && <span className="row g8 arw"><button type="button" className="ib rnd" aria-label={`Back in ${t}`} disabled={e.a} onClick={() => go(-1)}><ArrowLeft size={20} /></button><button type="button" className="ib rnd" aria-label={`More in ${t}`} disabled={e.b} onClick={() => go(1)}><ArrowRight size={20} /></button></span>}</div></div><div className="trk" ref={ref} onScroll={see}>{children}</div></section>;
}
export const Mini = ({ l }: { l: Listing }) => <Link to={'/property/' + l.id} className="li mid"><Pic src={cover(l)?.src} className="t72" /><span className="f1"><span className="b s ell blk">{l.name}</span><span className="s mut">{inr(l.rent)} /month, {sqft(l.area)}</span></span></Link>;
export function CompareBar() {
  const { db, act } = useStore(); const ls = db.compare.map((id) => db.listings.find((l) => l.id === id)!).filter(Boolean); if (!ls.length) return null;
  return <div className="cbar" role="region" aria-label="Spaces to compare"><div className="row g8 f1">{ls.map((l) => <span key={l.id} className="cbi"><Pic src={cover(l)?.src} className="t44" /><button type="button" aria-label={`Remove ${l.name} from Compare`} onClick={() => act.compare(l.id)}>×</button></span>)}<span className="s mut hm">{ls.length} of 3 chosen</span></div><Btn size="sm" to="/compare" className={ls.length < 2 ? 'dim' : ''}>{ls.length < 2 ? 'Add one more' : 'Compare'}</Btn></div>;
}
export const PromoTag = () => <span className="row g4 s"><Zap size={14} aria-hidden="true" />Promoted</span>;
