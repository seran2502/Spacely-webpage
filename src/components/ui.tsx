import { cloneElement, useEffect, useId, useRef, useState, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactElement, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { AlertCircle, CalendarDays, ChevronDown, LockKeyhole, ArrowUpDown, Building2, Camera, Check, ChevronLeft, ChevronRight, CircleParking, Droplets, Eye, EyeOff, Factory, FireExtinguisher, ImageOff, Info, Loader2, Minus, Package, Pause, Pencil, Plug, ShieldCheck, Snowflake, Store, Toilet, Truck, Users, Warehouse, X, Zap, Clock, Forklift, Rows3, ShoppingCart, Umbrella, type IconType } from './icons';
import { img } from '../lib/images';
import { avatar, initials, parse, todayIso } from '../lib/util';
import type { Category } from '../lib/types';
import logoSvg from '../assets/images/brand/logo.svg?raw';

export const CAT_ICON: Record<Category, IconType> = { Warehouse, 'Storage space': Package, 'Office space': Building2, 'Parking space': CircleParking, 'Industrial shed': Factory, 'Commercial space': Store };
/** The drawing for a type of space, the same one as in the apps. */
export const CatIcon = ({ c }: { c: Category }) => <img src={img('kinds/' + c.toLowerCase().replace(/ /g, '-'))} alt="" className="cic" width={48} height={48} />;
export const AM_ICON: Record<string, IconType> = { Security: ShieldCheck, CCTV: Camera, Parking: CircleParking, 'Power supply': Plug, 'Water supply': Droplets, 'Loading access': Forklift, 'Truck access': Truck, 'Fire safety': FireExtinguisher, Washroom: Toilet, 'Power backup': Zap, 'Three-phase power': Zap, 'Pallet racks': Rows3, Trolleys: ShoppingCart, '24×7 access': Clock, 'Goods lift': ArrowUpDown, Lift: ArrowUpDown, 'Air conditioning': Snowflake, 'Meeting room': Users, 'EV charging': Plug, 'Covered bays': Umbrella, Crane: Forklift, 'Street facing': Store };
const cx = (...a: (string | number | bigint | false | undefined | null)[]) => a.filter(Boolean).join(' ');

const svgOnly = logoSvg.replace(/<\?xml.*?\?>/, '').replace(/ width="[\d.]+"/, '').replace(/ height="[\d.]+"/, '');
export function Logo({ h = 26, sub }: { h?: number; sub?: string }) {
  return <span className="row g8"><span role="img" aria-label="Spacely" className="logo" style={{ height: h }} dangerouslySetInnerHTML={{ __html: svgOnly }} />{sub && <span className="mut m logosub" style={{ fontSize: Math.round(h * 0.6), lineHeight: 1, marginTop: 3 }}>{sub}</span>}</span>;
}
const PTS = Array.from({ length: 24 }, (_, i) => { const a = (Math.PI * i) / 12 - Math.PI / 2, r = i % 2 ? 9.2 : 11; return `${(12 + r * Math.cos(a)).toFixed(2)},${(12 + r * Math.sin(a)).toFixed(2)}`; }).join(' ');
export const Seal = ({ s = 14 }: { s?: number }) => <svg width={s} height={s} viewBox="0 0 24 24" aria-hidden="true"><polygon points={PTS} style={{ fill: 'var(--ok)', stroke: 'var(--ok)' }} strokeWidth="2" strokeLinejoin="round" /><path d="m7.8 12.3 2.8 2.7 5.6-5.8" fill="none" style={{ stroke: 'var(--onok)' }} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const TONE: Record<string, string[]> = {
  ok: ['Live', 'Available now', 'Confirmed', 'Accepted', 'Approved', 'Active', 'Completed', 'Contact verified', 'Successful', 'Resolved', 'Refunded'],
  wa: ['Requested', 'Pending', 'Under review', 'Awaiting response', 'In review', 'In progress', 'More information needed', 'Normal'],
  er: ['Changes required', 'Rejected', 'Declined', 'Cancelled', 'Suspended', 'Failed', 'Unavailable', 'High', 'Deleted'],
  in: ['New', 'New time suggested', 'Open', 'Starts later'], pr: ['Promoted'],
};
const MARK: Record<string, IconType> = { ok: Check, wa: Clock, er: X, Verified: Check, 'Contact verified': Check, Paused: Pause, Draft: Pencil, Promoted: Zap, 'Changes required': AlertCircle, 'More information needed': AlertCircle, Unavailable: Minus };
/** One badge shape everywhere. Colour and icon follow the meaning: leaf is fine, peach waits, red needs action, cream is a plain fact. */
export function Badge({ children, np }: { children: string; np?: boolean }) {
  const t = Object.keys(TONE).find((k) => TONE[k].includes(children)) || 'ne', dot = ['Live', 'New', 'Active', 'Open'].includes(children), M = dot ? undefined : MARK[children] || MARK[t];
  return <span className={cx('badge', t === 'in' ? 'ok' : t, np && 'np', !M && !dot && 'plain')}>{dot ? <i className="pt0" /> : M && <M size={14} strokeWidth={2.2} aria-hidden="true" />}{children}</span>;
}
type BtnP = { kind?: 'pri' | 'sec' | 'dan' | 'txt'; size?: 'sm' | 'xs'; full?: boolean; icon?: IconType; busy?: boolean; to?: string; children: ReactNode } & ButtonHTMLAttributes<HTMLButtonElement>;
export function Btn({ kind = 'pri', size, full, icon: I, busy, to, children, className, type = 'button', ...r }: BtnP) {
  const c = cx('btn', kind, size, full && 'full', className), body = <>{busy ? <Loader2 size={18} className="spin" aria-hidden="true" /> : I && <I size={18} aria-hidden="true" />}{children}</>;
  if (to) return <Link to={to} className={c} onClick={r.onClick as any} aria-label={r['aria-label']}>{body}</Link>;
  return <button {...r} type={type} className={c} aria-busy={busy || undefined} onClick={busy ? (e) => e.preventDefault() : r.onClick}>{body}</button>;
}
export const IconBtn = ({ icon: I, label, bd, dot, size = 22, className, ...r }: { icon: IconType; label: string; bd?: boolean; dot?: boolean; size?: number } & ButtonHTMLAttributes<HTMLButtonElement>) => <button type="button" title={label} aria-label={label} {...r} className={cx('ib', bd && 'bd', className)}><I size={size} aria-hidden="true" />{dot && <span className="dot" />}</button>;

export function Field({ label, error, hint, opt, children, className }: { label: ReactNode; error?: string; hint?: ReactNode; opt?: boolean; children: ReactElement<any>; className?: string }) {
  const id = useId(), e = id + 'e', h = id + 'h';
  return <div className={cx('fld', className)}><label htmlFor={id}>{label}{opt && <span className="mut"> (optional)</span>}</label>{cloneElement(children, { id, 'aria-invalid': error ? true : undefined, 'aria-describedby': cx(error && e, hint && h) || undefined })}{error && <p className="ferr" id={e} role="alert"><AlertCircle size={16} aria-hidden="true" />{error}</p>}{hint && <p className="xs mut" id={h}>{hint}</p>}</div>;
}
export const Txt = ({ icon: I, pre, post, className, ...r }: { icon?: IconType; pre?: ReactNode; post?: ReactNode } & Omit<InputHTMLAttributes<HTMLInputElement>, 'pre'>) => { const date = r.type === 'date', L = I || (date ? CalendarDays : undefined); return <div className={cx('inp', r['aria-invalid'] && 'bad', r.disabled && 'off', date && 'dtp', date && !r.value && 'nov', className)}>{L && <L size={20} aria-hidden="true" />}{pre && <span className="mut nw">{pre}</span>}<input {...r} />{post && <span className="s mut nw">{post}</span>}{date && <ChevronDown size={20} aria-hidden="true" />}</div>; };
export function Pass(p: InputHTMLAttributes<HTMLInputElement>) { const [on, set] = useState(false); return <div className={cx('inp', p['aria-invalid'] && 'bad')}><LockKeyhole size={20} aria-hidden="true" /><input {...p} type={on ? 'text' : 'password'} /><button type="button" className="ib" style={{ marginRight: -10 }} aria-label={on ? 'Hide password' : 'Show password'} aria-pressed={on} onClick={() => set(!on)}>{on ? <EyeOff size={20} /> : <Eye size={20} />}</button></div>; }
export const Sel = ({ ops, icon: I, className, ...r }: { ops: (string | [string, string])[]; icon?: IconType } & SelectHTMLAttributes<HTMLSelectElement>) => <div className={cx('inp slc', r['aria-invalid'] && 'bad', r.value === '' && 'nov', className)}>{I && <I size={20} aria-hidden="true" />}<select {...r}>{ops.map((o) => { const [v, t] = Array.isArray(o) ? o : [o, o]; return <option key={v} value={v}>{t}</option>; })}</select><ChevronDown size={20} aria-hidden="true" /></div>;
export const Area = (p: TextareaHTMLAttributes<HTMLTextAreaElement>) => <textarea {...p} className={cx('inp ta', p['aria-invalid'] && 'bad')} />;
/** Digits only, so a number field never holds "1e5" or a stray sign. */
export const Num = ({ value, onNum, ...r }: { value: number | ''; onNum: (n: number) => void } & Omit<Parameters<typeof Txt>[0], 'value' | 'onChange'>) => <Txt {...r} inputMode="numeric" value={value ? Number(value).toLocaleString('en-IN') : ''} onChange={(e) => onNum(Number(e.target.value.replace(/\D/g, '').slice(0, 9)))} />;
export const Tick = ({ on, set, children, n, error }: { on: boolean; set: (b: boolean) => void; children: ReactNode; n?: ReactNode; error?: string }) => <div><label className="opt"><input type="checkbox" className="cbx" checked={on} onChange={(e) => set(e.target.checked)} aria-invalid={error ? true : undefined} /><span className="f1">{children}</span>{n !== undefined && <span className="mut s">{n}</span>}</label>{error && <p className="ferr" role="alert">{error}</p>}</div>;
export const Switch = ({ on, set, label, sub }: { on: boolean; set: (b: boolean) => void; label: string; sub?: string }) => <button type="button" role="switch" aria-checked={on} className="swr" onClick={() => set(!on)}><span className="f1"><span className="m" style={{ display: 'block' }}>{label}</span>{sub && <span className="s mut">{sub}</span>}</span><span className="sw" /></button>;
export function Radio<T extends string>({ name, value, set, ops, cols = 2 }: { name: string; value: T | ''; set: (v: T) => void; ops: [T, string?, IconType?][]; cols?: number }) {
  return <div className="rads" role="radiogroup" aria-label={name} style={{ '--n': cols } as any}>{ops.map(([v, sub, I]) => <label key={v} className={cx('rad', value === v && 'on')}><input type="radio" name={name} checked={value === v} onChange={() => set(v)} />{I && <I size={22} aria-hidden="true" />}<span className="f1"><span className="m" style={{ display: 'block' }}>{v}</span>{sub && <span className="s mut">{sub}</span>}</span></label>)}</div>;
}
export function Pic({ src, alt = '', className, eager }: { src?: string; alt?: string; className?: string; eager?: boolean }) {
  // The result is kept with its address, so a photo that is ready before React listens is never reset to loading.
  const [r, setR] = useState<{ src?: string; st: 'ok' | 'bad' }>(), st = !src ? 'bad' : r && r.src === src ? r.st : 'load';
  const set = (v: 'ok' | 'bad') => setR((o) => (o && o.src === src && o.st === v ? o : { src, st: v }));
  return <span className={cx('ph pic', className, st === 'load' && 'sk')}>{st === 'bad' ? <span className="nopic" role="img" aria-label={alt ? `${alt}. Photo not available` : 'Photo not available'}><ImageOff size={22} aria-hidden="true" /><span>No photo yet</span></span> : <img ref={(e) => { if (e?.complete && e.naturalWidth) set('ok'); }} src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" onLoad={() => set('ok')} onError={() => set('bad')} />}</span>;
}
export const Avatar = ({ u, s = 40 }: { u?: { id: string; name: string; photo?: boolean }; s?: number }) => { const a = avatar(u); return <span className="av" style={{ width: s, height: s, backgroundImage: a ? `url("${a}")` : undefined, fontSize: s * 0.35 }} aria-hidden="true" data-i={a ? undefined : initials(u?.name || '?')} />; };
export const KV = ({ rows }: { rows: [ReactNode, ReactNode][] }) => <dl>{rows.map(([a, b], i) => <div className="kv" key={i}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>;
export const Note = ({ children, bad }: { children: ReactNode; bad?: boolean }) => <p className={cx('note', bad && 'nbad')}><Info size={18} aria-hidden="true" /><span>{children}</span></p>;
export const Illo = ({ name, h = 140 }: { name: string; h?: number }) => { const s = img('illustrations/' + name); return s ? <img src={s} alt="" height={h} className="illo" style={{ height: h }} /> : null; };
export const Empty = ({ art, title, text, children }: { art: string; title: string; text: string; children?: ReactNode }) => <div className="empty"><Illo name={art} /><h2 className="h4">{title}</h2><p className="mut">{text}</p>{children && <div className="row g8 wrap" style={{ justifyContent: 'center' }}>{children}</div>}</div>;
export const Tabs = ({ list, on, set, label }: { list: [string, number?][]; on: string; set: (s: string) => void; label: string }) => <div className="tabs in hs" role="group" aria-label={label}>{list.map(([t, n]) => <button type="button" key={t} className={t === on ? 'on' : ''} aria-pressed={t === on} onClick={() => set(t)}>{t}{n !== undefined && <span className="mut">{n}</span>}</button>)}</div>;
export function Pager({ page, pages, set }: { page: number; pages: number; set: (n: number) => void }) { if (pages < 2) return null; return <nav className="row sp g12 pgr" aria-label="Pages"><Btn kind="sec" size="sm" icon={ChevronLeft} disabled={page < 2} onClick={() => set(page - 1)}>Previous</Btn><span className="s">Page {page} of {pages}</span><Btn kind="sec" size="sm" disabled={page >= pages} onClick={() => set(page + 1)}>Next<ChevronRight size={18} aria-hidden="true" /></Btn></nav>; }
export const DateTile = ({ d }: { d: string }) => { const x = parse(d); return <span className="dt"><span className="xs mut">{x.toLocaleDateString('en-IN', { weekday: 'short' })}</span><span className="num">{x.getDate()}</span><span className="xs mut">{x.toLocaleDateString('en-IN', { month: 'short' })}</span></span>; };

/** Dialog. Keeps focus inside, closes on Escape, and gives focus back when it closes. */
export function Modal({ title, close, children, foot, wide, bare }: { title: string; close: () => void; children: ReactNode; foot?: ReactNode; wide?: boolean; bare?: boolean }) {
  const ref = useRef<HTMLDivElement>(null), id = useId(), cl = useRef(close); cl.current = close;
  useEffect(() => {
    const was = document.activeElement as HTMLElement | null, el = ref.current!;
    const items = () => [...el.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex="0"]')].filter((x) => x.offsetParent !== null);
    (el.querySelector<HTMLElement>('[data-autofocus]') || el).focus();
    const key = (e: KeyboardEvent) => {
      if (![...document.querySelectorAll('.mdl')].at(-1)?.isSameNode(el)) return;
      if (e.key === 'Escape') { e.stopPropagation(); cl.current(); }
      if (e.key === 'Tab') { const l = items(); if (!l.length) return; const a = document.activeElement; if (e.shiftKey && (a === l[0] || a === el)) { e.preventDefault(); l.at(-1)!.focus(); } else if (!e.shiftKey && a === l.at(-1)) { e.preventDefault(); l[0].focus(); } }
    };
    document.addEventListener('keydown', key); const n = (window as any).__m = ((window as any).__m || 0) + 1; document.body.classList.add('lock');
    return () => { document.removeEventListener('keydown', key); (window as any).__m = Math.max(0, ((window as any).__m || n) - 1); if (!(window as any).__m) document.body.classList.remove('lock'); if (was?.isConnected) was.focus(); };
  }, []);
  return createPortal(<div className={cx('ovl', bare && 'dark')} onMouseDown={(e) => e.target === e.currentTarget && close()}><div ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby={id} className={cx('mdl', wide && 'wide', bare && 'bare')}><div className="mdh"><h2 className="h3x" id={id}>{title}</h2><IconBtn icon={X} label="Close" onClick={close} /></div><div className="mdbd">{children}</div>{foot && <div className="mdf">{foot}</div>}</div></div>, document.body);
}
export function Menu({ label, button, items, className }: { label: string; button: ReactNode; items: { t: string; icon?: IconType; to?: string; on?: () => void; bad?: boolean }[]; className?: string }) {
  const [o, set] = useState(false), ref = useRef<HTMLDivElement>(null);
  useEffect(() => { if (!o) return; const c = (e: Event) => { if (!ref.current?.contains(e.target as Node)) set(false); }; const k = (e: KeyboardEvent) => { if (e.key === 'Escape') { set(false); ref.current?.querySelector('button')?.focus(); } }; document.addEventListener('mousedown', c); document.addEventListener('focusin', c); document.addEventListener('keydown', k); return () => { document.removeEventListener('mousedown', c); document.removeEventListener('focusin', c); document.removeEventListener('keydown', k); }; }, [o]);
  return <div className="mnw" ref={ref}><button type="button" className={className || 'ib bd'} aria-label={label} aria-expanded={o} onClick={() => set(!o)}>{button}</button>{o && <ul className="mnl">{items.map(({ t, icon: I, to, on, bad }) => { const b = <>{I && <I size={18} aria-hidden="true" />}{t}</>; return <li key={t}>{to ? <Link to={to} onClick={() => set(false)}>{b}</Link> : <button type="button" className={bad ? 'er' : ''} onClick={() => { set(false); on!(); }}>{b}</button>}</li>; })}</ul>}</div>;
}
/** Month calendar. Arrow keys move by day and week. */
export function Calendar({ value, set, off, marks = {}, label }: { value: string; set: (d: string) => void; off?: (d: string) => boolean; marks?: Record<string, string>; label: string }) {
  const [m, setM] = useState(() => (value || todayIso()).slice(0, 7)), ref = useRef<HTMLDivElement>(null), t = todayIso();
  useEffect(() => { if (value) setM(value.slice(0, 7)); }, [value]);
  const [y, mo] = m.split('-').map(Number), first = (new Date(y, mo - 1, 1).getDay() + 6) % 7, n = new Date(y, mo, 0).getDate();
  const id = (d: number) => `${m}-${String(d).padStart(2, '0')}`, days = Array.from({ length: n }, (_, i) => id(i + 1)), foc = days.includes(value) ? value : days.find((d) => !off?.(d)) || days[0];
  const go = (k: number) => { const d = new Date(y, mo - 1 + k, 1); setM(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`); };
  const key = (e: React.KeyboardEvent, i: number) => { const s = ({ ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 } as any)[e.key]; if (!s) return; e.preventDefault(); (ref.current!.querySelectorAll('.cd')[i + s] as HTMLElement)?.focus(); };
  return <div className="cal" role="group" aria-label={label}><div className="row sp"><IconBtn icon={ChevronLeft} label="Previous month" onClick={() => go(-1)} disabled={!!off && m <= t.slice(0, 7)} /><p className="b" aria-live="polite">{new Date(y, mo - 1, 1).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</p><IconBtn icon={ChevronRight} label="Next month" onClick={() => go(1)} /></div><div className="cg" ref={ref}>{['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((x, i) => <span key={i} className="xs mut" aria-hidden="true">{x}</span>)}{Array.from({ length: first }, (_, i) => <span key={'b' + i} />)}{days.map((d, i) => { const no = off?.(d); return <button type="button" key={d} className={cx('cd', d === value && 'on', d === t && 'td')} aria-disabled={no || undefined} aria-pressed={d === value} tabIndex={d === foc ? 0 : -1} aria-label={parse(d).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' }) + (no ? ', not available' : '') + (marks[d] ? `, ${marks[d]}` : '')} onKeyDown={(e) => key(e, i)} onClick={() => !no && set(d)}>{i + 1}{marks[d] && <i />}</button>; })}</div></div>;
}
export const Done = ({ art, title, children, foot }: { art: string; title: string; children: ReactNode; foot: ReactNode }) => <div className="done" role="status"><Illo name={art} h={150} /><h2 tabIndex={-1} ref={(e) => e?.focus()}>{title}</h2><div className="mut">{children}</div><div className="row g8 wrap dnf">{foot}</div></div>;
export const Okay = ({ children }: { children: ReactNode }) => <p className="row g6 s ok"><Check size={16} strokeWidth={2.4} aria-hidden="true" />{children}</p>;
/** Small form helper: errors appear after a field loses focus or after the person tries to continue. */
export function useForm<T extends Record<string, any>>(init: T, rules: (v: T) => Partial<Record<keyof T, string | false>>) {
  const [v, setV] = useState(init), [seen, setSeen] = useState<Record<string, boolean>>({}), e = rules(v);
  const on = (k: keyof T) => ({ value: v[k], onChange: (x: any) => setV((o) => ({ ...o, [k]: x.target.value })), onBlur: (x: any) => x.target.value && setSeen((s) => ({ ...s, [k]: true })) });
  return { v, setV, on, set: <K extends keyof T>(k: K, x: T[K]) => setV((o) => ({ ...o, [k]: x })), err: (k: keyof T) => ((seen[k as string] && e[k]) || undefined) as string | undefined, ok: (form?: HTMLElement | null) => { setSeen(Object.fromEntries(Object.keys(e).map((k) => [k, true]))); const bad = Object.values(e).some(Boolean); if (bad) setTimeout(() => form?.querySelector<HTMLElement>('[aria-invalid=true]')?.focus(), 30); return !bad; }, see: (k: keyof T) => setSeen((s) => ({ ...s, [k]: true })) };
}
export const wait = (ms = 650) => new Promise((r) => setTimeout(r, ms));
export { cx };

/** A floor seen from above at an angle. Each block is 250 sq. ft., so the picture shows the real size. */
export const BLOCK = 250;
export function Floor({ area, max = 24, cols = 6, className }: { area: number; max?: number; cols?: number; className?: string }) {
  const rows = max / cols, n = Math.min(max, Math.max(1, Math.round(area / BLOCK))), W = 62, D = 31, H = 26, ox = rows * W / 2 + 8, oy = H + 10, at = (c: number, r: number) => [ox + (c - r) * W / 2, oy + (c + r) * D / 2];
  const poly = (p: number[][]) => p.map((q) => q.join(',')).join(' '), [ax, ay] = at(0, 0), [bx, by] = at(cols, 0), [cx0, cy] = at(cols, rows), [dx, dy] = at(0, rows), k = 9;
  return <svg className={cx('floor', className)} viewBox={`0 0 ${(cols + rows) * W / 2 + 16} ${(cols + rows) * D / 2 + oy + k + 8}`} aria-hidden="true">
    <polygon className="fl0" points={poly([[dx, dy], [cx0, cy], [bx, by], [bx, by + k], [cx0, cy + k], [dx, dy + k]])} /><polygon className="fl1" points={poly([[ax, ay], [bx, by], [cx0, cy], [dx, dy]])} />
    {Array.from({ length: cols - 1 }, (_, i) => { const a = at(i + 1, 0), b = at(i + 1, rows); return <line key={'c' + i} className="fl2" x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />; })}{Array.from({ length: rows - 1 }, (_, i) => { const a = at(0, i + 1), b = at(cols, i + 1); return <line key={'r' + i} className="fl2" x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />; })}
    {Array.from({ length: max }, (_, i) => { const c = i % cols, r = Math.floor(i / cols), [x, y] = at(c, r), g = 4, w = W / 2 - g, d = D / 2 - g / 2, my = y + D / 2; return <g key={i} className={cx('fb', i < n && 'on')} style={{ transitionDelay: `${i < n ? i * 14 : 0}ms` }}><polygon className="f2" points={poly([[x - w, my - H], [x, my + d - H], [x, my + d], [x - w, my]])} /><polygon className="f3" points={poly([[x + w, my - H], [x, my + d - H], [x, my + d], [x + w, my]])} /><polygon className="f1x" points={poly([[x, my - d - H], [x + w, my - H], [x, my + d - H], [x - w, my - H]])} /></g>; })}
  </svg>;
}
