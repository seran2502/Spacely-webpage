import { useState, type ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, BadgeCheck, FileCheck, Plus, Zap, type LucideIcon } from 'lucide-react';
import { useStore } from '../lib/store';
import { useGate } from '../lib/gate';
import { art, img } from '../lib/images';
import { useVersion } from '../lib/versions';
import type { DB, Listing, Notif, Visit } from '../lib/types';
import { ago, available, cover, inr, listingOf, num, plural, promoted, sqft, userOf } from '../lib/util';
import { FAQ, Faqs, HOW, SizePick, live } from '../pages/public';
import { Mini, Save, Tags } from './cards';
import { Shot, Words, pick } from './heroparts';
import { Finder } from './search';
import { SpaceMap } from './map';
import { Badge, Btn, CatIcon, DateTile, Logo, Pic, Seal, cx } from './ui';

// Version 14, Bento. Every page opens with one grid of tiles. A tile holds one thing, and its size says how much it matters.
// The number classes set the width out of 12 (w3 to w12), and t2r makes a tile two rows high. The grid is in styles/bento.css.
type Tone = 'dark' | 'sky' | 'leaf';
const T = ({ c, tone, children }: { c: string; tone?: Tone; children: ReactNode }) => <section className={cx('bz', c, tone && 'bz-' + tone)}>{children}</section>;
const Head = ({ t, p, to, l = 'See all' }: { t: string; p?: string; to?: string; l?: string }) => <div className="bzh"><div><h2 className="h4">{t}</h2>{p && <p className="s mut">{p}</p>}</div>{to && <Link className="link s tap nw" to={to}>{l}</Link>}</div>;
/** One figure that opens the page behind it. */
const Figure = ({ n, l, to, c, tone }: { n: ReactNode; l: string; to: string; c: string; tone?: Tone }) => <Link to={to} className={cx('bz bzf', c, tone && 'bz-' + tone)}><span className="num">{n}</span><span className="bzfl">{l}<ArrowRight size={18} aria-hidden="true" /></span></Link>;
/** A space as a photo tile. */
const Space = ({ l, c, tag: H = 'h3' }: { l: Listing; c: string; tag?: 'h2' | 'h3' }) => <article className={cx('bz bzp', c)}><Pic src={cover(l)?.src} /><div className="bs"><Tags l={l} /></div><Save l={l} /><div className="bzc"><H className="nm"><Link to={'/property/' + l.id}>{l.name}</Link></H><p className="s"><b>{inr(l.rent)}</b> a month, {sqft(l.area)}</p></div></article>;
function Types({ c }: { c: string }) {
  const { db } = useStore(), ls = live(db);
  return <T c={c}><h2 className="h4">What are you looking for?</h2><ul className="bzt">{db.settings.categories.filter((x) => x.on).map(({ name }) => <li key={name}><Link to={'/explore?t=' + encodeURIComponent(name)}><CatIcon c={name} /><span><span className="b blk">{name}</span><span className="s mut">{plural(ls.filter((l) => l.type === name).length, 'space')}</span></span></Link></li>)}</ul></T>;
}
function AreaList({ c, tone, max }: { c: string; tone?: Tone; max: number }) {
  const { db } = useStore(), ls = live(db), as = db.settings.localities.map((a) => ({ a: a.name, on: a.on, l: ls.filter((l) => l.locality === a.name) })).filter((x) => x.on && x.l.length).slice(0, max);
  return <T c={c} tone={tone}><Head t="Rents by area" to="/explore?view=map" l="Open the map" /><ul className="bza">{as.map(({ a, l }) => <li key={a}><Link to={'/explore?a=' + encodeURIComponent(a)}><span>{a}</span><span className="num">from {inr(Math.min(...l.map((x) => x.rent)))}</span></Link></li>)}</ul></T>;
}

export function BentoTop() {
  const { db } = useStore(), ls = live(db), nav = useNavigate(), l = pick(ls, ['guindy-commercial-space', 'perungudi-office', 'ambattur-warehouse'])[0], soon = [...ls].sort((a, b) => a.from.localeCompare(b.from) || a.rent - b.rent).slice(0, 3);
  return <><Words />{l && <Shot l={l} className="tl2" />}<div className="tl3"><SizePick /></div><div className="tl4"><SpaceMap items={pick(ls, ['sriperumbudur-logistics-warehouse', 'ambattur-warehouse', 'guindy-commercial-space', 'red-hills-storage', 'omr-covered-parking'])} pick={(id) => nav('/property/' + id)} h={250} /></div>
    <div className="tl5"><p className="num">{ls.length}</p><p>{plural(ls.length, 'space').replace(/^\d+ /, '')} to rent now</p><ul>{soon.map((x) => <li key={x.id}><Link to={'/property/' + x.id}><b>{x.name}</b><span>{available(x) === 'Now' ? 'Free now' : `Free from ${available(x)}`}, {inr(x.rent)}</span></Link></li>)}</ul><Link to="/explore" className="bzgo">See all spaces<ArrowRight size={18} aria-hidden="true" /></Link></div></>;
}
export function BentoLanding() {
  const { db } = useStore(), { need } = useGate(), v = useVersion(), [side, setSide] = useState(0), ls = live(db), lead = 'guindy-commercial-space', p = db.settings.plans;
  const feat = ls.filter((l) => l.id !== lead).sort((a, b) => +promoted(db, b.id) - +promoted(db, a.id) || +b.verified - +a.verified || b.saves - a.saves).slice(0, 5), rec = [...ls].filter((l) => !feat.includes(l)).sort((a, b) => b.published - a.published).slice(0, 4);
  return <div className="w bzw"><div className="bzhd"><div><h2>Featured spaces</h2><p className="mut">Promoted and verified listings come first</p></div><Link className="link tap nw" to="/explore">See all</Link></div>
    <div className="bzg">{feat.slice(0, 3).map((l, i) => <Space key={l.id} l={l} c={i ? 'w3' : 'w6 t2r'} />)}<Types c="w6" />{feat.slice(3).map((l) => <Space key={l.id} l={l} c="w3" />)}<AreaList c="w6" tone="sky" max={8} />
      <T c="w8" tone="leaf"><div className="bzh wrap"><h2>How Spacely works</h2><div className="seg" role="group" aria-label="How it works for">{HOW.map(([t], i) => <button type="button" key={t} className={side === i ? 'on' : ''} aria-pressed={side === i} onClick={() => setSide(i)}>{t}</button>)}</div></div><ol className="bzs">{HOW[side][1].map(([a, b], k) => <li key={a}><span className="num">{k + 1}</span><p className="b">{a}</p><p className="s">{b}</p></li>)}</ol></T>
      <T c="w4"><Head t="Just added" to="/explore?sort=new" /><div className="lst bzl">{rec.map((l) => <Mini key={l.id} l={l} />)}</div></T>
      <section className="bz w6 bz-dark bzo"><div><Logo h={22} sub="Partner" /><h2 className="hx">Put your empty space to work</h2><p>List a warehouse, a floor, a yard or a few parking bays, and decide who to rent to.</p><div className="row g8 wrap"><Btn onClick={() => need('list')}>List your space free</Btn><Btn kind="sec" to="/for-partners">See how it works</Btn></div></div><img src={img('marketing/owner-listing') || art('role-partner', v.c)} alt="" loading="lazy" /></section>
      <T c="w6"><Head t="Pricing for partners" p="Looking for space is always free." to="/pricing" l="Compare plans" /><dl className="bzr">{[['Free listing', 'Photos, enquiries and visits', '₹0'], ['Verified listing', 'We check the papers, once for each listing', inr(db.settings.verifyPrice)], ['Boost space', `Higher in search for ${p.map((x) => x.days).join(', ')} days`, `${inr(Math.min(...p.map((x) => x.price)))} to ${inr(Math.max(...p.map((x) => x.price)))}`]].map(([a, b, c]) => <div key={a}><dt><span className="b blk">{a}</span><span className="s mut">{b}</span></dt><dd className="num">{c}</dd></div>)}</dl><p className="s mut">These are concept prices. Spacely takes no commission on rent.</p></T>
      <T c="w5"><h2 className="h4">What we check, and what we don’t</h2><ul className="bzk">{([[<FileCheck size={22} />, 'Every listing', 'Clear photos, a real address and complete details.'], [<Seal s={22} />, 'Verified listings', 'Owner identity and property papers, compared by a person on our team.'], [<BadgeCheck size={22} />, 'Still up to you', 'Visit the space and read the agreement before you pay anyone.']] as [ReactNode, string, string][]).map(([i, a, b]) => <li key={a}>{i}<div><p className="b">{a}</p><p className="s mut">{b}</p></div></li>)}</ul></T>
      <section className="bz w7 bzq"><Head t="Common questions" to="/faq" l="All questions" /><Faqs list={[FAQ[0], FAQ[1], FAQ[2], FAQ[5]]} /></section></div></div>;
}
export function BentoHome({ rec, near, seen, last, news, nx, n }: { rec: Listing[]; near: Listing[]; seen: Listing[]; last?: string; news: Notif[]; nx?: Visit; n: { s: number; e: number; v: number } }) {
  const { db, user } = useStore(), u = user!, nav = useNavigate(), close = near.filter((l) => !rec.slice(0, 3).includes(l));
  return <div className="w bzw bztop"><div className="bzg">
    <section className="bz w8 bzhi"><h1>Hello {u.name.split(' ')[0]}, what space do you need?</h1><Finder />{last && <p className="s">Continue your last search: <Link className="ulk" to={'/explore?q=' + encodeURIComponent(last)}>{last}</Link></p>}</section>
    <T c="w4" tone="dark">{nx ? <><h2 className="h4">Next visit</h2><div className="row g16"><DateTile d={nx.date} /><div className="f1"><p className="b">{listingOf(db, nx.listing).name}</p><p className="s">Confirmed for {nx.slot} with {userOf(db, nx.owner).name}</p></div></div><Btn kind="sec" size="sm" to={`/activity?tab=visits&id=${nx.id}`}>See visit details</Btn></> : <><h2 className="h4">No visits booked</h2><p className="s">Pick a space, then choose a day and time to see it.</p><Btn kind="sec" size="sm" to="/explore">Explore spaces</Btn></>}</T>
    <Figure c="w2" n={n.s} l="Saved" to="/saved" tone="sky" /><Figure c="w2" n={n.e} l="Enquiries" to="/activity" /><Figure c="w2" n={n.v} l="Visits" to="/activity?tab=visits" />
    <T c="w6"><Head t="New for you" to="/notifications" />{news.length ? news.slice(0, 2).map((x) => <Link key={x.id} to={x.link} className="nw1"><span className="b s">{x.title}</span><span className="s mut ell">{x.text}</span></Link>) : <p className="s mut">You have read everything.</p>}</T></div>
    <div className="bzhd"><div><h2>Recommended for you</h2><p className="mut">{u.need.type ? `Because you are looking for ${u.need.type.toLowerCase().replace(' space', '')} space` : 'Popular with other people'}</p></div><Link className="link tap nw" to={u.need.type ? '/explore?t=' + encodeURIComponent(u.need.type) : '/explore'}>See all</Link></div>
    <div className="bzg">{rec.slice(0, 3).map((l, i) => <Space key={l.id} l={l} c={i ? 'w3' : 'w6 t2r'} />)}<Types c="w6" /></div>
    <div className="bzhd"><h2>Near {db.area || u.locality || 'you'}</h2><Link className="link tap nw" to="/explore?sort=near">See all</Link></div>
    <div className="bzg">{close.slice(0, 2).map((l) => <Space key={l.id} l={l} c="w3" />)}<div className="bz w6 t2r bzm"><SpaceMap items={near.length ? near : live(db).slice(0, 6)} pick={(id) => nav('/property/' + id)} h={480} /></div><AreaList c={close.length ? 'w6' : 'w6 t2r'} tone="leaf" max={8} />
      {seen.length > 0 && <T c="w8"><h2 className="h4">Recently viewed</h2><div className="lst row3 bzl">{seen.map((l) => <Mini key={l.id} l={l} />)}</div></T>}<T c={seen.length ? 'w4' : 'w12'} tone="sky"><h2>Have space to rent out?</h2><p>Your account can list space too. A basic listing is free.</p><Btn to="/partner">List your space</Btn></T></div></div>;
}
const Acts = ({ list }: { list: [string, LucideIcon, string][] }) => <ul className="bzx">{list.map(([t, I, to]) => <li key={to}><Link to={to}><I size={20} aria-hidden="true" />{t}</Link></li>)}</ul>;
export function BentoPartner({ name, counts, all, liveN, review, views, saves, conv, todo, chart, best, table, visits, acts, profile }: { name: string; counts: [string, number, string][]; all: number; liveN: number; review: number; views: number; saves: number; conv: string; todo: ReactNode; chart: ReactNode; best?: Listing; table: ReactNode; visits: Visit[]; acts: Notif[]; profile?: [number, string] }) {
  const { db } = useStore();
  return <div className="bzg bzd"><T c="w6" tone="dark"><h1>Hello {name}</h1><p>{counts[0][1] ? `${plural(counts[0][1], 'new enquiry')} to answer.` : 'Every enquiry has a reply.'}</p><Acts list={[['Add space', Plus, '/partner/add'], ['Boost a listing', Zap, '/partner/boost'], ['Verify a listing', BadgeCheck, '/partner/verify']]} /></T>
    {counts.map(([a, b, to], i) => <Figure key={a} c="w2" n={b} l={a} to={to} tone={i ? undefined : 'sky'} />)}
    <section className="bz w8 t2r">{chart}</section><Figure c="w4" n={<>{liveN}<small> of {all}</small></>} l="Listings are live" to="/partner/listings?tab=Live" tone="leaf" />
    <T c="w4"><h2 className="h4">Last 7 days</h2><dl className="bzr sml">{[['Views', num(views)], ['Saves in all', num(saves)], ['Views that led to an enquiry', conv + '%'], ['Listings under review', num(review)]].map(([a, b]) => <div key={a}><dt>{a}</dt><dd className="num">{b}</dd></div>)}</dl></T>
    {todo && <section className="bz w6 bzn">{todo}</section>}
    {best && <article className={cx('bz bzp', todo ? 'w6' : 'w12')}><Pic src={cover(best)?.src} /><div className="bzc"><h2 className="nm"><Link to={'/partner/preview/' + best.id}>{best.name}</Link></h2><p className="s">Most viewed this week, {num(best.views.reduce((a, b) => a + b, 0))} views</p></div></article>}
    <section className="bz w12 bzn tw">{table}</section>
    <T c={profile ? 'w4' : 'w6'}><Head t="Visits" to="/partner/visits" />{visits.length ? <div className="lst bzl">{visits.map((v) => <Link key={v.id} to={`/partner/visits?id=${v.id}`} className="li mid"><DateTile d={v.date} /><span className="f1"><span className="b s blk ell">{userOf(db, v.seeker).name}</span><span className="xs mut blk ell">{v.slot}, {listingOf(db, v.listing)?.name}</span><Badge>{v.status}</Badge></span></Link>)}</div> : <p className="s mut">No visits are booked.</p>}</T>
    <T c={profile ? 'w4' : 'w6'}><h2 className="h4">Recent activity</h2>{acts.length ? acts.slice(0, 3).map((n) => <Link key={n.id} to={n.link} className="nw1"><span className="b s">{n.title}</span><span className="s mut">{n.text} {ago(n.at)}</span></Link>) : <p className="s mut">Nothing yet.</p>}</T>
    {profile && <T c="w4" tone="sky"><h2 className="h4">Your profile</h2><p className="bzbig num">{profile[0]}%</p><div className="mtr" role="progressbar" aria-label="Profile completion" aria-valuenow={profile[0]} aria-valuemin={0} aria-valuemax={100}><i style={{ width: profile[0] + '%' }} /></div><p className="s">{profile[1]}</p><Btn size="sm" to="/partner/account/business">Complete profile</Btn></T>}</div>;
}
const Trio = ({ t, list, c, tone }: { t: string; list: [string, ReactNode][]; c: string; tone?: Tone }) => <T c={c} tone={tone}><h2 className="h4">{t}</h2><dl className="bzr sml">{list.map(([a, b]) => <div key={a}><dt>{a}</dt><dd className="num">{b}</dd></div>)}</dl></T>;
export function BentoAdmin({ role, wait, db, promos, verif, boost, chart, types, trail, audit }: { role: string; wait: [string, number, string][]; db: DB; promos: number; verif: number; boost: number; chart: ReactNode; types: ReactNode; trail: ReactNode; audit: boolean }) {
  const ls = db.listings, act = (k: 'seeker' | 'partner') => db.users.filter((u) => u[k] && u.status === 'Active').length, sum = wait.reduce((n, w) => n + w[1], 0);
  return <><div className="bzg bzd"><T c={wait.length ? 'w4 t2r' : 'w12'} tone="dark"><h1>Overview</h1><p>{sum ? 'Waiting for a decision' : 'Nothing is waiting for a decision'}</p>{sum > 0 && <p className="bzbig num">{sum}</p>}<p className="s">You are logged in as {role.toLowerCase()}.</p></T>
    {wait.map(([a, b, to], i) => <Figure key={a} c={wait.length === 1 ? 'w8 t2r' : wait.length === 2 ? 'w8' : wait.length === 3 && i === 2 ? 'w8' : 'w4'} n={b} l={a} to={to} tone={i ? undefined : 'sky'} />)}
    <section className="bz w8 t2r">{chart}</section><Trio c="w4" t="People" list={[['All users', num(db.users.length)], ['Active seekers', num(act('seeker'))], ['Active partners', num(act('partner'))]]} /><Trio c="w4" t="Spaces" tone="leaf" list={[['All properties', num(ls.length)], ['Live listings', num(ls.filter((l) => l.status === 'Live').length)], ['Active promotions', num(promos)]]} />
    <section className="bz w7">{types}</section><section className="bz w5 t2r"><Head t="Recent admin activity" to={audit ? '/admin/audit' : undefined} />{trail}</section>
    <T c="w7" tone="sky"><h2 className="h4">Revenue</h2><p className="bzbig num">{inr(verif + boost)}</p><dl className="bzr sml two"><div><dt>Verification</dt><dd className="num">{inr(verif)}</dd></div><div><dt>Promotions</dt><dd className="num">{inr(boost)}</dd></div></dl></T></div><p className="s mut mt16">Sample data. Revenue counts verification and promotion payments only, never rent.</p></>;
}
