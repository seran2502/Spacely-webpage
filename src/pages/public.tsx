import { Fragment, useEffect, useState, type ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, BadgeCheck, Check, FileCheck, Plus } from 'lucide-react';
import { useStore } from '../lib/store';
import { useGate } from '../lib/gate';
import { art, img } from '../lib/images';
import { useVersion, type Section } from '../lib/versions';
import type { Category, DB } from '../lib/types';
import { cover, inr, num, plural, promoted, slug, sqft } from '../lib/util';
import { Rail, VCard } from '../components/cards';
import { SpaceMap } from '../components/map';
import { HeroFor } from '../components/heroes';
import { BentoLanding } from '../components/bento';
import { Hub } from '../components/menus';
import { BLOCK, Btn, CatIcon, Floor, Illo, Logo, Pic, Seal } from '../components/ui';

const STAND: Record<Category, string> = { Warehouse: 'ambattur-warehouse/3-interior-2', 'Storage space': 'padi-storage-unit/1-exterior', 'Office space': 'perungudi-office/2-interior', 'Parking space': 'omr-covered-parking/2-interior', 'Industrial shed': 'avadi-industrial-shed/1-exterior', 'Commercial space': 'guindy-commercial-space/1-exterior' };
/** Uses images/categories/<name>.webp when it exists, otherwise a sample property photo of the same type. */
export const catPic = (c: Category) => img('categories/' + slug(c)) || img('properties/' + STAND[c]);
export const heroPic = () => img('hero/landing-hero') || img('properties/ambattur-warehouse/5-access');
export const live = (db: DB) => db.listings.filter((l) => l.status === 'Live');
export const H = ({ t, p, to, l }: { t: string; p?: string; to?: string; l?: string }) => <div className="row sp g16 sh"><div><h2>{t}</h2>{p && <p className="mut">{p}</p>}</div>{to && <Link className="link nw tap" to={to}>{l || 'See all'}</Link>}</div>;
export function Tiles() { const { db } = useStore(), ls = live(db); return <div className="tiles">{db.settings.categories.filter((c) => c.on).map(({ name: c }) => <Link key={c} to={'/explore?t=' + encodeURIComponent(c)}><span className="tx1"><span className="b">{c}</span><span className="s mut">{plural(ls.filter((l) => l.type === c).length, 'space')}</span></span><Pic src={catPic(c)} /><CatIcon c={c} /></Link>)}</div>; }
/** Pick a size and see it on the floor plan, with the spaces that have that much room. */
export function SizePick() {
  const { db } = useStore(), [n, set] = useState(2000), c = live(db).filter((l) => l.area >= n).length;
  return <div className="szp"><Floor area={n} /><p className="b" id="szq">How much room do you need?</p><div className="row g8 wrap" role="group" aria-labelledby="szq">{[500, 1000, 2000, 3000, 5000].map((x) => <button type="button" key={x} className={x === n ? 'on' : ''} aria-pressed={x === n} onClick={() => set(x)}>{num(x)}<span className="sr"> square feet</span></button>)}</div><p className="s szr"><Link to={'/explore?amin=' + n} className="ulk">{c === 1 ? 'See 1 space' : `See ${c} spaces`} with {sqft(n)} or more</Link><span className="blk">Each block is {BLOCK} sq. ft.</span></p></div>;
}
export function Areas({ max = 8 }: { max?: number }) { const { db } = useStore(), ls = live(db); const as = db.settings.localities.filter((a) => a.on).map((a) => ({ a: a.name, l: ls.filter((l) => l.locality === a.name) })).filter((x) => x.l.length).slice(0, max); return <div className="areas">{as.map(({ a, l }) => <Link key={a} to={'/explore?a=' + encodeURIComponent(a)}><Pic src={cover(l[0])?.src} className="t64" /><span><span className="b blk">{a}</span><span className="s mut">{plural(l.length, 'space')} from {inr(Math.min(...l.map((x) => x.rent)))}</span></span></Link>)}</div>; }
export function Plans() { const { db } = useStore(), p = db.settings.plans; return <><div className="card plans">{[['Free listing', '₹0', 'For every listing', ['Property listing with photos', 'Location and pricing', 'Direct enquiries', 'Visit management']], ['Verified listing', inr(db.settings.verifyPrice), 'One-time, for each listing', ['We check the owner’s identity', 'We check the property papers', 'Verified badge on the listing']], ['Boost space', `${inr(Math.min(...p.map((x) => x.price)))} to ${inr(Math.max(...p.map((x) => x.price)))}`, `${p.map((x) => x.days).join(', ')} days`, ['Higher place in search', 'Shown to people looking in your area', 'A place in featured spaces', 'Views and clicks for each boost']]].map(([a, b, c, d]) => <div key={a as string}><p className="b">{a}</p><p className="num">{b}</p><p className="s mut">{c}</p><ul className="tick">{(d as string[]).map((x) => <li key={x}><Check size={18} strokeWidth={2.2} aria-hidden="true" />{x}</li>)}</ul></div>)}</div><p className="s mut mt12">These are concept prices. Spacely takes no commission. Rent and the agreement are settled directly between the owner and the person renting.</p></>; }
export const FAQ: [string, string, string][] = [
  ['Looking for space', 'Does it cost anything to look for a space?', 'No. Searching, sending enquiries and booking visits are free.'],
  ['Looking for space', 'Can I rent only part of a space?', 'Yes, when the owner allows it. Each listing says either “Rent from” with the smallest area, or “Whole space only”.'],
  ['Looking for space', 'Who do I pay the rent to?', 'You pay the owner directly, under the agreement you both sign. Spacely does not collect rent or deposits.'],
  ['Looking for space', 'Is the rent on the listing final?', 'It is the asking rent. You agree the final amount, deposit and other charges with the owner.'],
  ['Listing a space', 'How long does it take to list a space?', 'There are eight short steps. We save your answers as you go, so you can stop and finish later.'],
  ['Listing a space', 'Why is my listing under review?', 'We check each new listing for clear photos, a real address and complete details before it shows in search.'],
  ['Listing a space', 'Do I have to pay for verification?', 'No. A basic listing is free and can go live without it. Verification is an optional one-time payment that adds the Verified badge.'],
  ['Trust and safety', 'What does Verified mean?', 'We compared the owner’s identity and the property papers with the listing. It does not cover the condition of the building, so always visit before you agree.'],
  ['Trust and safety', 'Does Promoted mean Verified?', 'No. Promoted means the owner paid to show the listing higher. The two labels are separate.'],
  ['Trust and safety', 'Someone asked for money before a visit. What should I do?', 'Don’t pay. Report the person from the chat or the listing, and we will look into it.'],
];
export const Faqs = ({ list }: { list: [string, string, string][] }) => <div className="card faq">{list.map(([, q, a]) => <details key={q}><summary>{q}<Plus size={20} aria-hidden="true" /></summary><p className="mut">{a}</p></details>)}</div>;
export const HOW: [string, [string, string][]][] = [['If you need space', [['Search', 'Look by area, size and rent. No account needed.'], ['Send an enquiry', 'Say how much space you need and from when.'], ['Visit', 'Pick a day and time. The owner confirms.'], ['Agree directly', 'Settle the rent and papers with the owner.']]], ['If you have space', [['List it', 'Eight short steps, saved as you go.'], ['We review it', 'It goes live once the details are clear.'], ['Get enquiries', 'See who is asking and what they need.'], ['Manage visits', 'Confirm a time or suggest another.']]]];
const Steps = ({ i }: { i: number }) => <ol className="stps">{HOW[i][1].map(([a, b], k) => <li key={a}><span className="num">{k + 1}</span><p className="b">{a}</p><p className="s">{b}</p></li>)}</ol>;
export const How = ({ side }: { side?: number }) => <div className={side === undefined ? 'grid2' : ''}>{HOW.filter((_, i) => side === undefined || i === side).map(([t, l]) => <div className="card pad" key={t}><h3 style={{ marginBottom: 8 }}>{t}</h3><ol className="hw">{l.map(([a, b], i) => <li key={a}><span className="num">{i + 1}</span><div><p className="b">{a}</p><p className="s mut">{b}</p></div></li>)}</ol></div>)}</div>;
/** Areas beside the map. Choosing an area shows its price pins; choosing a pin shows the space. */
function AreaMap() {
  const { db } = useStore(), ls = live(db), as = db.settings.localities.filter((a) => a.on && ls.some((l) => l.locality === a.name)).map((a) => a.name), [a, setA] = useState(''), [on, setOn] = useState(''), cur = ls.find((l) => l.id === on);
  return <section className="nite"><div className="w"><div><h2 className="hx">Rents around Chennai</h2><p className="lead">Every price on the map is the rent for a month. Choose one to see the space.</p><div className="row g8 wrap" role="group" aria-label="Area">{['', ...as].map((x) => <button type="button" key={x} className={x === a ? 'on' : ''} aria-pressed={x === a} onClick={() => { setA(x); setOn(''); }}>{x || 'All areas'}</button>)}</div>{cur ? <Link to={'/property/' + cur.id} className="pickd"><Pic src={cover(cur)?.src} className="t72" /><span className="f1"><span className="b blk">{cur.name}</span><span className="s">{inr(cur.rent)} a month, {sqft(cur.area)}</span></span><ArrowRight size={20} aria-hidden="true" /></Link> : <Btn to={'/explore?view=map' + (a ? '&a=' + encodeURIComponent(a) : '')} kind="sec">Open the full map</Btn>}</div><SpaceMap items={ls.filter((l) => !a || l.locality === a)} on={on} pick={setOn} h={460} /></div></section>;
}
export function Landing() {
  const { db } = useStore(), { need } = useGate(), v = useVersion(), [side, setSide] = useState(0), ls = live(db), feat = [...ls].sort((a, b) => +promoted(db, b.id) - +promoted(db, a.id) || +b.verified - +a.verified || b.saves - a.saves).slice(0, 7), rec = [...ls].sort((a, b) => b.published - a.published).slice(0, 7);
  const part: Record<Section, ReactNode> = {
    cats: <div className="w lift"><h2 className="sr">What are you looking for?</h2><Tiles /></div>,
    feat: <div className="w"><Rail t="Featured spaces" p="Promoted and verified listings come first" to="/explore">{feat.map((l) => <VCard key={l.id} l={l} />)}</Rail></div>,
    map: <AreaMap />,
    new: <div className="w"><Rail t="Just added" to="/explore?sort=new">{rec.map((l) => <VCard key={l.id} l={l} />)}</Rail></div>,
    how: <div className="w"><section className="howx"><div className="row sp g16 wrap"><h2>How Spacely works</h2><div className="seg" role="group" aria-label="How it works for">{HOW.map(([t], i) => <button type="button" key={t} className={side === i ? 'on' : ''} aria-pressed={side === i} onClick={() => setSide(i)}>{t}</button>)}</div></div><Steps i={side} /></section></div>,
    promo: <div className="w"><section className="promo"><div><p style={{ marginBottom: 16 }}><Logo h={24} sub="Partner" /></p><h2 className="hx">Put your empty space to work</h2><p className="lead">List a warehouse, a floor, a yard or a few parking bays. Enquiries, visits and messages stay in one place, and you decide who to rent to.</p><div className="row g8 wrap"><Btn onClick={() => need('list')}>List your space free</Btn><Btn kind="sec" to="/for-partners">See how it works</Btn></div></div><img src={img('marketing/owner-listing') || art('role-partner', v.c)} alt="" loading="lazy" /></section></div>,
    checks: <div className="w"><section className="s1 split"><div><h2>What we check, and what we don’t</h2><p className="mut">Every listing is reviewed before it shows in search. Owners can also ask for a paper check, which adds the Verified badge.</p></div><ul className="ben">{[[<FileCheck size={24} />, 'Every listing', 'Clear photos, a real address and complete details.'], [<Seal s={24} />, 'Verified listings', 'Owner identity and property papers, compared by a person on our team.'], [<BadgeCheck size={24} />, 'Still up to you', 'Visit the space and read the agreement before you pay anyone.']].map(([i, a, b]) => <li key={a as string}>{i}<div><p className="b">{a}</p><p className="s mut">{b}</p></div></li>)}</ul></section></div>,
    price: <div className="w"><section className="s1" id="pricing"><H t="Pricing for partners" p="Looking for space is always free." /><Plans /></section></div>,
    faq: <div className="w"><section className="s1 faqs"><H t="Common questions" to="/faq" l="All questions" /><Faqs list={[FAQ[0], FAQ[1], FAQ[2], FAQ[5], FAQ[7]]} /></section></div>,
  };
  if (v.bento) return <><HeroFor v={v} /><BentoLanding /></>;
  return <><HeroFor v={v} />{v.menu === 'hub' && <Hub />}{v.order.map((k) => <Fragment key={k}>{part[k]}</Fragment>)}</>;
}
export function ForPartners() {
  const { need } = useGate(), v = useVersion();
  return <><section className="pt"><div className="w"><div><p style={{ marginBottom: 16 }}><Logo h={24} sub="Partner" /></p><h1 className="hx">List your space and choose who rents it</h1><p className="mut lead">For owners, brokers and property managers around Chennai.</p><Btn onClick={() => need('list')}>List your space free</Btn></div><img src={img('marketing/owner-listing') || art('role-partner', v.c)} alt="" /></div></section>
    <div className="w"><section className="s1"><H t="What you get" /><div className="grid3">{[['Direct enquiries', 'You see the business, the area they need, the dates and their message before you reply.'], ['Visits without phone tag', 'People pick from free times. You confirm, or suggest another.'], ['Rent part of it', 'Set the smallest area you will rent, and let several small businesses share a large building.'], ['Control over availability', 'Pause a listing or change the date it is free in two taps.'], ['No commission', 'Rent is paid straight to you. We only charge if you choose verification or a boost.'], ['Plain numbers', 'Views, saves and enquiries for each listing, so you can see what works.']].map(([a, b]) => <div key={a} className="pl0"><h3>{a}</h3><p className="mut">{b}</p></div>)}</div></section></div>
    <section className="band"><div className="w"><H t="How listing works" /><How side={1} /></div></section><div className="w"><section className="s1"><H t="Pricing" /><Plans /></section><section className="faqs" style={{ paddingBottom: 56 }}><H t="Questions from partners" to="/faq" l="All questions" /><Faqs list={FAQ.filter((x) => x[0] === 'Listing a space')} /></section></div></>;
}
export function NotFound({ kind = '404' }: { kind?: '404' | 'gone' | '500' }) {
  const nav = useNavigate(); useEffect(() => { document.title = 'Page not found | Spacely'; }, []);
  const [t, p] = { '404': ['We can’t find that page', 'The link may be old or typed wrongly. Search for a space, or go back.'], gone: ['This listing was removed', 'The owner deleted it, or the link is wrong. There may be similar spaces nearby.'], '500': ['Something went wrong on our side', 'Your saved work is safe. Reload the page. If it happens again, contact support.'] }[kind];
  return <div className="w"><div className="empty" style={{ padding: '72px 0' }}><Illo name="no-results" h={170} /><h1>{t}</h1><p className="mut">{p}</p><div className="row g8 wrap" style={{ justifyContent: 'center' }}>{kind === '500' ? <Btn onClick={() => location.reload()}>Reload the page</Btn> : <Btn to="/explore">Explore spaces</Btn>}<Btn kind="sec" onClick={() => nav(-1)}>Go back</Btn></div></div></div>;
}
