import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, Clock, MapPin, Search } from 'lucide-react';
import { useStore } from '../lib/store';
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
  const { act } = useStore(), nav = useNavigate(), [q, setQ] = useState(q0);
  useEffect(() => setQ(q0), [q0]);
  const go = (x: string) => { if (x.trim()) act.searched(x.trim()); nav(url({ q: x.trim(), t: t0 })); };
  return <form className="inp hsr" role="search" onSubmit={(e) => { e.preventDefault(); if (!q.trim() && !q0) e.currentTarget.querySelector('input')!.focus(); else go(q); }}><button aria-label="Search"><Search size={20} /></button><SearchBox value={q} set={setQ} go={go} placeholder="Area, type or size" /></form>;
}
export function Finder() {
  const { db, act } = useStore(), nav = useNavigate(), [a, setA] = useState(db.area), [q, setQ] = useState('');
  useEffect(() => setA(db.area), [db.area]);
  const go = (x: string) => { if (x.trim()) act.searched(x.trim()); nav(url({ a, q: x.trim() })); };
  return <form className="finder" role="search" onSubmit={(e) => { e.preventDefault(); go(q); }}><div className="inp slc fa"><MapPin size={20} aria-hidden="true" /><select aria-label="Area" value={a} onChange={(e) => setA(e.target.value)}><option value="">All of Chennai</option>{db.settings.localities.filter((x) => x.on).map((x) => <option key={x.name}>{x.name}</option>)}</select><ChevronDown size={20} aria-hidden="true" /></div><SearchBox className="inp fq" value={q} set={setQ} go={go} placeholder="Try “Oragadam shed”"><Search size={20} aria-hidden="true" /></SearchBox><button className="btn ink">Search</button></form>;
}
