import type { ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useStore } from '../lib/store';
import { img } from '../lib/images';
import type { Listing } from '../lib/types';
import { useVersion, type Hero, type Version } from '../lib/versions';
import { available, cover, inr, plural, sqft } from '../lib/util';
import { SizePick, catPic, live } from '../pages/public';
import { Finder } from './search';
import { SpaceMap } from './map';
import { SiteHead } from './shells';
import { Pic } from './ui';

// The top of the landing page. Every version shows the same words, search and live spaces, laid out in its own way.
const Words = ({ children }: { children?: ReactNode }) => <div className="b1"><h1>Find space that fits your business</h1><p>Warehouses, storage, offices and parking around Chennai, direct from the people who run them.</p><Finder />{children}</div>;
const useLive = () => { const { db } = useStore(); return live(db); };
const pick = (ls: Listing[], ids: string[]) => ids.map((id) => ls.find((l) => l.id === id)).filter((l): l is Listing => !!l);
/** A photo of a space, with its name and rent. */
const Shot = ({ l, className }: { l: Listing; className?: string }) => <Link to={'/property/' + l.id} className={'hsh ' + (className || '')}><Pic src={cover(l)?.src} eager /><span className="hcp"><b>{l.name}</b><span>{inr(l.rent)} a month</span></span></Link>;
function Kinds() { const { db } = useStore(), ls = live(db); return <ul className="hkd">{db.settings.categories.filter((c) => c.on).map(({ name }) => <li key={name}><Link to={'/explore?t=' + encodeURIComponent(name)}><span>{name}</span><span className="num">{ls.filter((l) => l.type === name).length}</span></Link></li>)}</ul>; }

function Type() { return <><Words /><Kinds /></>; }
function Register() {
  const ls = useLive().sort((a, b) => a.from.localeCompare(b.from) || a.rent - b.rent).slice(0, 7);
  return <><Words /><div className="hrg"><table><caption>Free soonest</caption><thead><tr><th scope="col">Space</th><th scope="col">Area</th><th scope="col">Free from</th><th scope="col">Rent a month</th></tr></thead><tbody>{ls.map((l) => <tr key={l.id}><th scope="row"><Link to={'/property/' + l.id}>{l.name}</Link></th><td>{sqft(l.area)}</td><td>{available(l)}</td><td>{inr(l.rent)}</td></tr>)}</tbody></table><Link className="ulk" to="/explore">See all spaces</Link></div></>;
}
/** Versions that lead with one photo each lead with a different one. */
const LEAD: Record<number, string> = { 10: 'perungudi-office', 14: 'guindy-commercial-space', 15: 't-nagar-shop-front', 17: 'omr-covered-parking', 18: 'oragadam-industrial-shed' };
const useLead = () => { const n = useVersion().n, ls = useLive(); return pick(ls, [LEAD[n], 'perungudi-office', 'ambattur-warehouse'])[0]; };
const Photo = () => <Words />;
function Split() { const l = useLead(); return <><Words />{l && <Shot l={l} className="big1" />}</>; }
function MapHero() { const ls = useLive(), nav = useNavigate(); return <><Words /><SpaceMap items={ls} pick={(id) => nav('/property/' + id)} h={560} /></>; }
function Mosaic() { const ls = pick(useLive(), ['ambattur-warehouse', 'guindy-commercial-space', 'perungudi-office', 'omr-covered-parking', 'red-hills-storage']); return <><Words /><div className="hms">{ls.map((l) => <Shot key={l.id} l={l} />)}</div></>; }
function Cover() { const ls = pick(useLive(), ['guindy-commercial-space', 'perungudi-office', 'red-hills-storage', 'ambattur-warehouse']); return <><Words />{ls[0] && <Shot l={ls[0]} className="big1" />}<ul className="hin" aria-label="Also free to rent">{ls.slice(1).map((l) => <li key={l.id}><Link to={'/property/' + l.id}><b>{l.name}</b><span>{sqft(l.area)}, {inr(l.rent)} a month</span></Link></li>)}</ul></>; }
function Bento() {
  const ls = useLive(), l = useLead(), nav = useNavigate();
  return <><Words />{l && <Shot l={l} className="tl2" />}<div className="tl3"><SizePick /></div><div className="tl4"><SpaceMap items={ls.slice(0, 5)} pick={(id) => nav('/property/' + id)} h={250} /></div><Link to="/explore" className="tl5"><span className="num">{ls.length}</span><span>{plural(ls.length, 'space').replace(/^\d+ /, '')} to rent now</span><ArrowRight size={22} aria-hidden="true" /></Link></>;
}
/** Kolam: dots with lines that loop around them, the same on all four sides, as drawn on doorsteps in Tamil Nadu. */
function KolamArt({ n = 13 }: { n?: number }) {
  const s = 40, h = s / 2, m = (n * s) / 2, fold = (i: number) => Math.min(i, n - 1 - i), d: string[] = [], dots: [number, number][] = [];
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const a = fold(x), b = fold(y), X = x * s, Y = y * s, loop = (a + b) % 2 === 0 ? (a * b) % 3 !== 1 : (a * b) % 3 === 1;
    d.push(loop ? `M${X + h} ${Y}A${h} ${h} 0 0 1 ${X} ${Y + h}M${X + s} ${Y + h}A${h} ${h} 0 0 0 ${X + h} ${Y + s}` : `M${X + h} ${Y}A${h} ${h} 0 0 0 ${X + s} ${Y + h}M${X} ${Y + h}A${h} ${h} 0 0 1 ${X + h} ${Y + s}`);
    if (x && y) dots.push([X, Y]);
  }
  return <svg className="klm" viewBox={`${-m * 0.42} ${-m * 0.42} ${m * 2.84} ${m * 2.84}`} aria-hidden="true"><g transform={`rotate(45 ${m} ${m})`}><path d={d.join('')} fill="none" strokeWidth="5" strokeLinecap="round" />{dots.map(([x, y]) => <circle key={x + '-' + y} cx={x} cy={y} r="4" />)}</g></svg>;
}
const Kolam = () => <><KolamArt /><Words /><KolamArt /></>;
function Sign() { return <div className="sgn"><Words /><Kinds /></div>; }

const PARTS: Record<Exclude<Hero, 'floor'>, () => ReactNode> = { type: Type, register: Register, photo: Photo, split: Split, map: MapHero, mosaic: Mosaic, cover: Cover, bento: Bento, kolam: Kolam, sign: Sign };
export function HeroFor({ v }: { v: Version }) {
  if (v.hero === 'floor') return <div className="ban"><SiteHead hero /><div className="w"><Words /><SizePick /></div></div>;
  const P = PARTS[v.hero];
  return <div className={'ban hz hz-' + v.hero}>{v.hero === 'photo' && <Pic src={img('hero/landing-hero') || (v.n === 19 ? img('properties/sriperumbudur-logistics-warehouse/2-interior') : catPic(v.dark ? 'Warehouse' : 'Office space'))} className="hbg" eager />}<SiteHead hero /><div className="w hzw"><P /></div></div>;
}
