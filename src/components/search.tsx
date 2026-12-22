import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, MapPin, Search } from 'lucide-react';
import { useStore } from '../lib/store';
import { CATS } from '../lib/seed';
import { suggest } from '../lib/util';
import { cx } from './ui';
/** Text box with suggestions. Arrow keys move through them, Enter opens one, Escape closes the list. */
export function SearchBox({ value, set, go, placeholder, className, children }: { value: string; set: (s: string) => void; go: (q: string) => void; placeholder: string; className?: string; children?: ReactNode }) {
  const { db } = useStore(), nav = useNavigate(), id = useId(), [o, setO] = useState(false), [i, setI] = useState(-1), ref = useRef<HTMLDivElement>(null);
  const recent = !value.trim(), list = recent ? db.searches.map((s) => ({ label: s, sub: 'Recent search', to: '' })) : suggest(db, value);
  useEffect(() => { const c = (e: Event) => !ref.current?.contains(e.target as Node) && setO(false); document.addEventListener('mousedown', c); return () => document.removeEventListener('mousedown', c); }, []);
  const choose = (n: number) => { const s = list[n]; setO(false); setI(-1); if (s.to) nav(s.to); else { set(s.label); go(s.label); } };
  return <div className={cx('sbx', className)} ref={ref}>{children}<input role="combobox" aria-expanded={o && !!list.length} aria-controls={id} aria-autocomplete="list" aria-activedescendant={i >= 0 ? id + i : undefined} aria-label="Search by area or space name" autoComplete="off" placeholder={placeholder} value={value} onFocus={() => setO(true)} onBlur={(e) => !ref.current?.contains(e.relatedTarget as Node) && setO(false)} onChange={(e) => { set(e.target.value); setO(true); setI(-1); }}
    onKeyDown={(e) => { if (e.key === 'ArrowDown' && list.length) { e.preventDefault(); setO(true); setI((x) => (x + 1) % list.length); } else if (e.key === 'ArrowUp' && list.length) { e.preventDefault(); setI((x) => (x <= 0 ? list.length - 1 : x - 1)); } else if (e.key === 'Escape') setO(false); else if (e.key === 'Enter') { if (o && i >= 0) { e.preventDefault(); choose(i); } else setO(false); } }} />
    {o && !!list.length && <ul className="sug" role="listbox" id={id} aria-label={recent ? 'Recent searches' : 'Suggestions'}>{list.map((s, n) => <li key={s.label + s.sub} id={id + n} role="option" aria-selected={n === i} className={n === i ? 'on' : ''} onMouseDown={(e) => { e.preventDefault(); choose(n); }}>{recent ? <Clock size={18} aria-hidden="true" /> : s.sub === 'Area' ? <MapPin size={18} aria-hidden="true" /> : <Search size={18} aria-hidden="true" />}<span className="f1 ell">{s.label}</span><span className="s mut nw">{s.sub}</span></li>)}</ul>}</div>;
}
const url = (o: Record<string, string>) => { const p = new URLSearchParams(); for (const k in o) if (o[k]) p.set(k, o[k]); return '/explore' + (p.size ? '?' + p : ''); };
export function HeadSearch({ q0 = '', t0 = '' }: { q0?: string; t0?: string }) {
  const { act } = useStore(), nav = useNavigate(), [q, setQ] = useState(q0), [t, setT] = useState(t0);
  useEffect(() => { setQ(q0); setT(t0); }, [q0, t0]);
  const go = (x: string) => { if (x.trim()) act.searched(x.trim()); nav(url({ q: x.trim(), t })); };
  return <form className="hsr" role="search" onSubmit={(e) => { e.preventDefault(); if (!q.trim() && !q0 && t === t0) e.currentTarget.querySelector('input')!.focus(); else go(q); }}><select aria-label="Type of space" value={t} onChange={(e) => setT(e.target.value)}><option value="">All types</option>{CATS.map((c) => <option key={c}>{c}</option>)}</select><SearchBox value={q} set={setQ} go={go} placeholder="Search by area or space name" /><button aria-label="Search"><Search size={22} /></button></form>;
}
export function Finder({ extra }: { extra?: ReactNode }) {
  const { db, act } = useStore(), nav = useNavigate(), [t, setT] = useState(''), [a, setA] = useState(db.area), [q, setQ] = useState('');
  useEffect(() => setA(db.area), [db.area]);
  const go = (x: string) => { if (x.trim()) act.searched(x.trim()); nav(url({ t, a, q: x.trim() })); };
  return <form className="finder" role="search" onSubmit={(e) => { e.preventDefault(); go(q); }}><div className="ftabs hs" role="group" aria-label="Type of space">{['', ...db.settings.categories.filter((c) => c.on).map((c) => c.name)].map((c) => <button type="button" key={c} className={t === c ? 'on' : ''} aria-pressed={t === c} onClick={() => setT(c)}>{c || 'All spaces'}</button>)}{extra}</div>
    <div className="fr"><label className="fa"><MapPin size={20} aria-hidden="true" /><select aria-label="Area" value={a} onChange={(e) => setA(e.target.value)}><option value="">All of Chennai</option>{db.settings.localities.filter((x) => x.on).map((x) => <option key={x.name}>{x.name}</option>)}</select></label><SearchBox className="fq" value={q} set={setQ} go={go} placeholder="Try “Oragadam shed”"><Search size={20} aria-hidden="true" /></SearchBox><button className="btn pri">Search</button></div></form>;
}
