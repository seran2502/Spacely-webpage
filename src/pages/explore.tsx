import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowUpDown, Bookmark, ChevronDown, LayoutGrid, Map as MapIcon, SlidersHorizontal, X } from 'lucide-react';
import { useStore } from '../lib/store';
import { AMENITIES, GEO } from '../lib/seed';
import type { DB, Listing } from '../lib/types';
import { day, inr, km, matches, num, place, plural, promoted, sqft, todayIso, uid } from '../lib/util';
import { setWant, here } from '../lib/gate';
import { HCard } from '../components/cards';
import { SpaceMap } from '../components/map';
import { Btn, Empty, Modal, Note, Pic, Sel, Tick, Txt, CatIcon, cx } from '../components/ui';
import { onMap, useVersion } from '../lib/versions';
import { catPic, live } from './public';

const SORT: [string, string][] = [['', 'Recommended'], ['low', 'Lowest rent'], ['high', 'Highest rent'], ['big', 'Largest area'], ['new', 'Recently added'], ['near', 'Nearest']];
const csvOf = (p: URLSearchParams, k: string) => (p.get(k) || '').split(',').filter(Boolean);
/** All filters live in the address, so Back, refresh and shared links keep them. */
export function filterSpaces(db: DB, p: URLSearchParams, need = '') {
  const n = (k: string) => Number(p.get(k)) || 0, t = csvOf(p, 't'), a = csvOf(p, 'a'), am = csvOf(p, 'am'), q = p.get('q') || '', av = p.get('av') || '', me = db.geo || GEO[db.area];
  const out = live(db).filter((l) => (!t.length || t.includes(l.type)) && (!a.length || a.includes(l.locality)) && (!q || matches(l, q)) && (!n('rmin') || l.rent >= n('rmin')) && (!n('rmax') || l.rent <= n('rmax')) && (!n('pmax') || l.rent / l.area <= n('pmax')) && (!n('amin') || l.area >= n('amin')) && (!n('amax') || (l.partial ? l.minArea : l.area) <= n('amax')) && (!av || l.from <= (av === 'now' ? todayIso() : av)) && (!n('dur') || l.minMonths <= n('dur')) && (!n('road') || l.road >= n('road')) && (!p.get('v') || l.verified) && am.every((x) => l.amenities.includes(x)));
  const s = p.get('sort'), rank = (l: Listing) => (q && matches(l, q, true) ? 20 : 0) + (promoted(db, l.id) ? 4 : 0) + (l.verified ? 2 : 0) + (l.type === need ? 3 : 0) + (l.locality === db.area ? 2 : 0);
  return out.sort((x, y) => s === 'low' ? x.rent - y.rent : s === 'high' ? y.rent - x.rent : s === 'big' ? y.area - x.area : s === 'new' ? y.published - x.published : s === 'near' && me ? km(me, place(x)) - km(me, place(y)) : rank(y) - rank(x) || y.published - x.published);
}
const Sec = ({ t, children, open = true, n }: { t: string; children: ReactNode; open?: boolean; n?: number }) => <details open={open}><summary>{t}{!!n && <span className="cntr">{n}</span>}<ChevronDown size={18} aria-hidden="true" /></summary><div>{children}</div></details>;
function Filters({ p, put }: { p: URLSearchParams; put: (o: Record<string, string>) => void }) {
  const { db } = useStore(), ls = live(db);
  const multi = (k: string, v: string) => { const c = csvOf(p, k); put({ [k]: (c.includes(v) ? c.filter((x) => x !== v) : [...c, v]).join(',') }); };
  const S = ({ k, l, ops }: { k: string; l: string; ops: [string, string][] }) => <Sel aria-label={l} value={p.get(k) || ''} onChange={(e) => put({ [k]: e.target.value })} ops={ops} />;
  const rents = [10000, 15000, 20000, 30000, 40000, 50000, 60000], areas = [250, 500, 1000, 1500, 2000, 3000, 5000];
  return <><Sec t="Location" n={csvOf(p, 'a').length}>{db.settings.localities.filter((x) => x.on && ls.some((l) => l.locality === x.name)).map(({ name }) => <Tick key={name} on={csvOf(p, 'a').includes(name)} set={() => multi('a', name)} n={ls.filter((l) => l.locality === name).length}>{name}</Tick>)}</Sec>
    <Sec t="Type of space" n={csvOf(p, 't').length}><div className="slots">{db.settings.categories.filter((c) => c.on).map(({ name }) => <button type="button" key={name} className={cx('chip', csvOf(p, 't').includes(name) && 'on')} aria-pressed={csvOf(p, 't').includes(name)} onClick={() => multi('t', name)}>{name}</button>)}</div></Sec>
    <Sec t="Monthly rent"><div className="row g8"><S k="rmin" l="Lowest rent" ops={[['', 'No min'], ...rents.map((x) => [String(x), inr(x)] as [string, string])]} /><S k="rmax" l="Highest rent" ops={[['', 'No max'], ...rents.map((x) => [String(x), inr(x)] as [string, string])]} /></div></Sec>
    <Sec t="Price per sq. ft."><S k="pmax" l="Highest price per square foot" ops={[['', 'Any price'], ['8', 'Up to ₹8'], ['12', 'Up to ₹12'], ['15', 'Up to ₹15'], ['30', 'Up to ₹30'], ['50', 'Up to ₹50']]} /></Sec>
    <Sec t="Area in sq. ft."><div className="row g8"><S k="amin" l="Smallest area" ops={[['', 'No min'], ...areas.map((x) => [String(x), num(x)] as [string, string])]} /><S k="amax" l="Largest area" ops={[['', 'No max'], ...areas.map((x) => [String(x), num(x)] as [string, string])]} /></div></Sec>
    <Sec t="Available"><div className="col g8"><Tick on={p.get('av') === 'now'} set={(b) => put({ av: b ? 'now' : '' })}>Free now</Tick><label className="s mut" htmlFor="avd">Free by</label><Txt id="avd" type="date" min={todayIso()} value={p.get('av') === 'now' ? '' : p.get('av') || ''} onChange={(e) => put({ av: e.target.value })} /></div></Sec>
    <Sec t="How long you need it"><S k="dur" l="Rental duration" ops={[['', 'Any length'], ['1', '1 month'], ['3', '3 months'], ['6', '6 months'], ['11', '11 months or more']]} /></Sec>
    <Sec t="Trust"><Tick on={!!p.get('v')} set={(b) => put({ v: b ? '1' : '' })}>Verified listings only</Tick></Sec>
    <Sec t="Facilities" n={csvOf(p, 'am').length}>{AMENITIES.map((x) => <Tick key={x} on={csvOf(p, 'am').includes(x)} set={() => multi('am', x)}>{x}</Tick>)}</Sec>
    <Sec t="Road width"><S k="road" l="Road width" ops={[['', 'Any width'], ['20', '20 ft or wider'], ['30', '30 ft or wider'], ['40', '40 ft or wider'], ['60', '60 ft or wider']]} /></Sec></>;
}
const KEYS = ['q', 't', 'a', 'rmin', 'rmax', 'pmax', 'amin', 'amax', 'av', 'dur', 'v', 'am', 'road'];
function chipsOf(p: URLSearchParams) {
  const g = (k: string) => p.get(k) || '', out: [string, string, string][] = [];
  if (g('q')) out.push([`“${g('q')}”`, 'q', '']); for (const k of ['t', 'a', 'am']) csvOf(p, k).forEach((v) => out.push([v, k, csvOf(p, k).filter((x) => x !== v).join(',')]));
  if (g('rmin')) out.push([`From ${inr(+g('rmin'))}`, 'rmin', '']); if (g('rmax')) out.push([`Up to ${inr(+g('rmax'))}`, 'rmax', '']); if (g('pmax')) out.push([`Up to ₹${g('pmax')} per sq. ft.`, 'pmax', '']);
  if (g('amin')) out.push([`At least ${sqft(+g('amin'))}`, 'amin', '']); if (g('amax')) out.push([`Up to ${sqft(+g('amax'))}`, 'amax', '']); if (g('av')) out.push([g('av') === 'now' ? 'Free now' : `Free by ${day(g('av'))}`, 'av', '']);
  if (g('dur')) out.push([`For ${plural(+g('dur'), 'month')}`, 'dur', '']); if (g('road')) out.push([`Road ${g('road')} ft or wider`, 'road', '']); if (g('v')) out.push(['Verified', 'v', '']);
  return out;
}
export function Explore() {
  const { db, user, act, open, toast } = useStore(), [p, setP] = useSearchParams(), [m, setM] = useState(false), [on, setOn] = useState(''), refs = useRef<Record<string, HTMLElement | null>>({});
  const put = (o: Record<string, string>) => setP((x) => { const n = new URLSearchParams(x); for (const k in o) o[k] ? n.set(k, o[k]) : n.delete(k); if (!('n' in o)) n.delete('n'); return n; }, { replace: true, preventScrollReset: true });
  const key = p.toString(), list = useMemo(() => filterSpaces(db, p, user?.need.type), [key, db, user]), chips = chipsOf(p), ver = useVersion(), map = onMap(p, ver), page = ver.cols === 4 ? 8 : 6, shown = Math.min(Number(p.get('n')) || page, list.length), me = db.geo || GEO[db.area];
  const fkey = KEYS.map((k) => p.get(k)).join('|') + p.get('sort'), [sk, setSk] = useState(false), first = useRef(true);
  useEffect(() => { if (first.current) { first.current = false; return; } setSk(true); const t = setTimeout(() => setSk(false), 180); return () => clearTimeout(t); }, [fkey]);
  const clear = () => setP(new URLSearchParams(map ? 'view=map' : p.get('view') ? 'view=list' : ''), { replace: true });
  const t = csvOf(p, 't'), a = csvOf(p, 'a'), title = `${t.length === 1 ? t[0] : 'Commercial space'} for rent in ${a.length === 1 ? a[0] : 'Chennai'}`;
  const save = () => { if (!user) { setWant({ path: here() }); open({ kind: 'auth' }); return; } const s = new URLSearchParams(p); s.delete('n'); s.delete('view'); const query = s.toString(); if (db.savedSearches[user.id]?.some((x) => x.query === query)) return toast('You already saved this search.'); act.update((d) => { (d.savedSearches[user.id] ??= []).unshift({ id: uid('s'), name: chips.map((c) => c[0]).join(', '), query, at: Date.now() }); }); toast('Search saved. Find it in Account.'); };
  const pick = (id: string) => { setOn(id); refs.current[id]?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); };
  const none = <Empty art="no-results" title="No spaces match" text={p.get('q') ? `Nothing matches “${p.get('q')}” with these filters. Check the spelling, or remove a filter.` : 'Try a wider area, a higher rent or fewer facilities.'}><Btn size="sm" onClick={clear}>Clear all filters</Btn>{chips.length > 1 && <Btn size="sm" kind="sec" onClick={() => put({ [chips.at(-1)![1]]: chips.at(-1)![2] })}>Remove “{chips.at(-1)![0].replace(/[“”]/g, '')}”</Btn>}</Empty>;
  const multi = (v: string) => put({ t: (t.includes(v) ? t.filter((x) => x !== v) : [...t, v]).join(',') });
  const quick: [string, string, string][] = [['Verified', 'v', '1'], ['Free now', 'av', 'now'], ['Under ₹20,000', 'rmax', '20000'], ['1,000 sq. ft. or more', 'amin', '1000'], ['Rent for 1 month', 'dur', '1']];
  return <div className="xp"><div className="w"><div className="cir" role="group" aria-label="Type of space">{db.settings.categories.filter((c) => c.on).map(({ name }) => <button type="button" key={name} aria-pressed={t.includes(name)} className={t.includes(name) ? 'on' : ''} onClick={() => multi(name)}><Pic src={catPic(name)} /><CatIcon c={name} /><span>{name}</span></button>)}</div>
    <h1 className="rh"><span aria-live="polite">{plural(list.length, 'result')}</span><span className="rh2">{title}</span></h1></div>
    <div className="qbar"><div className="w"><div className="qk"><button type="button" className={cx('chip', chips.length > 0 && 'cnt1')} onClick={() => setM(true)}><SlidersHorizontal size={16} aria-hidden="true" />Filters{chips.length > 0 && ` (${chips.length})`}</button><label className="chip srt"><ArrowUpDown size={16} aria-hidden="true" /><select aria-label="Sort by" value={p.get('sort') || ''} onChange={(e) => { put({ sort: e.target.value }); if (e.target.value === 'near' && !me) open({ kind: 'where' }); }}>{SORT.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select><ChevronDown size={16} aria-hidden="true" /></label>
      {quick.map(([l, k, v]) => { const y = p.get(k) === v; return <button type="button" key={l} className={cx('chip', y && 'on')} aria-pressed={y} onClick={() => put({ [k]: y ? '' : v })}>{l}</button>; })}</div>
      <div className="seg vsg" role="group" aria-label="View">{([['', 'List', LayoutGrid], ['map', 'Map', MapIcon]] as const).map(([v, l, I]) => <button type="button" key={l} className={map === !!v ? 'on' : ''} aria-pressed={map === !!v} onClick={() => put({ view: v || (ver.list === 'split' ? 'list' : '') })}><I size={16} aria-hidden="true" />{l}</button>)}</div></div></div>
    <div className="w">{p.get('sort') === 'near' && <p className="s mut mb12">{me ? <>Sorted by distance from {db.geo ? 'your location' : db.area}. </> : <>Choose an area to sort by distance. </>}<button type="button" className="link" onClick={() => open({ kind: 'where' })}>{me ? 'Change' : 'Choose area'}</button></p>}
      {chips.length > 0 && <div className="row g8 wrap mb16" role="group" aria-label="Filters in use">{chips.map(([l, k, v]) => <button type="button" className="chip" key={k + l} aria-label={`Remove filter ${l}`} onClick={() => put({ [k]: v })}>{l}<X size={14} aria-hidden="true" /></button>)}<button type="button" className="link s tap" onClick={clear}>Clear all</button><button type="button" className="link2 s" onClick={save}><Bookmark size={16} aria-hidden="true" />Save search</button></div>}
      {map ? (list.length ? <div className="mpv"><SpaceMap items={list} on={on} pick={pick} h={600} me={me} /><div className="mpl">{list.map((l) => <div key={l.id} ref={(e) => { refs.current[l.id] = e; }} onMouseEnter={() => setOn(l.id)} onFocus={() => setOn(l.id)}><HCard l={l} tag="h2" sel={on === l.id} /></div>)}</div></div> : <div className="card">{none}</div>)
        : sk ? <div className="xg" aria-hidden="true">{[1, 2, 3].map((i) => <div key={i} className="hc skc"><div className="im sk" /><div className="bd"><i className="sk" style={{ width: '60%' }} /><i className="sk" style={{ width: '40%' }} /><i className="sk" style={{ height: 44 }} /></div></div>)}</div>
        : list.length ? <><div className="xg">{list.slice(0, shown).map((l) => <HCard key={l.id} l={l} tag="h2" />)}</div>{shown < list.length ? <div className="more"><p className="s mut">Showing {shown} of {list.length}</p><Btn kind="sec" onClick={() => put({ n: String(shown + page) })}>Load more</Btn></div> : list.length > page && <p className="s mut more">Showing all {list.length}</p>}<Note>Promoted spaces can appear higher in results. Being promoted does not mean a space is verified.</Note><div style={{ height: 40 }} /></> : <div className="card">{none}</div>}</div>
    {m && <Modal wide title="Filters" close={() => setM(false)} foot={<><Btn kind="sec" onClick={clear}>Clear all</Btn><Btn onClick={() => setM(false)}>Show {plural(list.length, 'space')}</Btn></>}><div className="flt in"><Filters p={p} put={put} /></div></Modal>}</div>;
}
