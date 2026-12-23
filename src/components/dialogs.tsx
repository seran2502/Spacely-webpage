import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Briefcase, ChevronLeft, ChevronRight, Clock, Copy, Maximize, LocateFixed, Mail, Send } from 'lucide-react';
import { useStore } from '../lib/store';
import { getWant, setWant, here, useGate } from '../lib/gate';
import { GEO, LOCALITIES, SLOTS } from '../lib/seed';
import { cover, dayFree, inr, listingOf, months, photos, slotFree, sqft, todayIso, userOf, visitWhen, weekday, estimate, maskPhone } from '../lib/util';
import type { Listing } from '../lib/types';
import { Illo, Area, Avatar, Btn, Calendar, Done, Field, IconBtn, Modal, Note, Num, Pic, Radio, Sel, Txt, cx, useForm, wait } from './ui';

export const Summary = ({ l }: { l: Listing }) => <div className="row g12 box"><Pic src={cover(l)?.src} className="t72" /><div className="f1"><p className="b ell">{l.name}</p><p className="s mut">{l.locality}, {l.rent ? `${inr(l.rent)} a month, ` : ''}{sqft(l.area)}</p></div></div>;
export const DURATIONS: [string, string][] = [['1', '1 month'], ['2', '2 months'], ['3', '3 months'], ['6', '6 months'], ['12', '12 months'], ['24', '24 months']];
const Err = ({ children }: { children: string }) => <p className="ferr" role="alert">{children}</p>;

function Enquiry({ id }: { id: string }) {
  const { db, user, act, open, online } = useStore(), nav = useNavigate(), l = listingOf(db, id), o = userOf(db, l.owner), ref = useRef<HTMLFormElement>(null);
  const dup = db.enquiries.find((e) => e.listing === id && e.seeker === user!.id && (e.status === 'Awaiting response' || e.status === 'Accepted'));
  const [st, set] = useState<'form' | 'busy' | 'done' | 'fail'>('form'), [eid, setEid] = useState(''), close = () => open(null);
  const f = useForm({ area: l.partial ? 0 : l.area, from: '', months: '', kind: '' as '' | 'Business' | 'Individual', biz: '', msg: '' }, (v) => ({ area: l.partial && (v.area < l.minArea || v.area > l.area) && `Enter an area between ${sqft(l.minArea)} and ${sqft(l.area)}`, from: !v.from ? 'Choose a move-in date' : v.from < l.from && `Choose ${weekday(l.from)} or later. The space is not free before that.`, months: !v.months && 'Choose how long you need it', kind: !v.kind && 'Choose one', biz: v.kind === 'Business' && !v.biz.trim() && 'Enter your business name' }));
  if (dup && st === 'form') return <Modal title="You already sent an enquiry" close={close} foot={<><Btn kind="sec" onClick={close}>Close</Btn><Btn onClick={() => { close(); nav(`/activity?tab=enquiries&id=${dup.id}`); }}>View enquiry</Btn></>}><Summary l={l} /><p>Your enquiry for this space is {dup.status === 'Accepted' ? 'accepted' : 'waiting for a reply'}. Withdraw it first if you want to send a new one, or send {o.name} a message.</p></Modal>;
  if (st === 'done') return <Modal title="Enquiry sent" close={close}><Done art="done-enquiry" title="Your enquiry is on its way" foot={<><Btn onClick={() => { close(); nav(`/activity?tab=enquiries&id=${eid}`); }}>View enquiry</Btn><Btn kind="sec" onClick={() => { close(); nav('/explore'); }}>Continue exploring</Btn></>}>{o.name} can now accept it, decline it or write to you. We will show the answer in your notifications.</Done></Modal>;
  const send = async () => { if (!f.ok(ref.current)) return; set('busy'); await wait(); if (!online) return set('fail'); setEid(act.enquire(user!.id, id, { area: l.partial ? f.v.area : l.area, from: f.v.from, months: +f.v.months, kind: f.v.kind || 'Individual', biz: f.v.kind === 'Business' ? f.v.biz.trim() : '', msg: f.v.msg.trim() })); set('done'); };
  const e = estimate(l, f.v.area, 1);
  return <Modal title="Send an enquiry" close={close} foot={<><Btn kind="sec" onClick={close}>Cancel</Btn><Btn busy={st === 'busy'} onClick={send}>{st === 'fail' ? 'Try again' : 'Send enquiry'}</Btn></>}><form ref={ref} className="col g16" noValidate onSubmit={(x) => { x.preventDefault(); send(); }}><Summary l={l} />{st === 'fail' && <Err>You are offline, so the enquiry was not sent. Check your connection and try again.</Err>}
    <Field label="Area you need" error={f.err('area')} hint={l.partial ? `${f.v.area >= l.minArea && f.v.area <= l.area ? `About ${inr(e.rent)} a month for this area. ` : ''}${sqft(l.minArea)} to ${sqft(l.area)} available.` : 'This space is rented as a whole.'}><Num icon={Maximize} value={l.partial ? f.v.area : l.area} disabled={!l.partial} onNum={(n) => f.set('area', n)} onBlur={() => f.see('area')} post="sq. ft." /></Field>
    <div className="grid2 k2"><Field label="Move in" error={f.err('from')}><Txt type="date" min={l.from > todayIso() ? l.from : todayIso()} {...f.on('from')} /></Field><Field label="For how long" error={f.err('months')} hint={l.minMonths > 1 ? `At least ${months(l.minMonths)}` : undefined}><Sel icon={Clock} ops={[['', 'Choose'], ...DURATIONS.filter(([m]) => +m >= l.minMonths)]} {...f.on('months')} /></Field></div>
    <div><p className="lab mb8">Renting as</p><Radio name="Renting as" value={f.v.kind} set={(v) => f.set('kind', v)} ops={[['Business'], ['Individual']]} />{f.err('kind') && <Err>{f.err('kind')!}</Err>}</div>{f.v.kind === 'Business' && <Field label="Business name" error={f.err('biz')}><Txt icon={Briefcase} {...f.on('biz')} autoComplete="organization" /></Field>}
    <Field label="Message" opt><Area rows={3} maxLength={500} placeholder="What will you use the space for?" {...f.on('msg')} /></Field><Note>{o.name} will see your name, business name and mobile number, {maskPhone(user!.phone)}. Nobody else will.</Note></form></Modal>;
}
export function PickTime({ listing, date, slot, set, ignore, err }: { listing: string; date: string; slot: string; set: (d: string, s: string) => void; ignore?: string; err?: string }) {
  const { db } = useStore();
  return <div className="pick"><Calendar label="Choose a day" value={date} set={(d) => set(d, '')} off={(d) => !dayFree(db, listing, d, ignore)} /><div><p className="lab">{date ? `Times on ${weekday(date)}` : 'Choose a day to see the times'}</p>{date && <div className="slots" role="group" aria-label="Times">{SLOTS.map((s) => { const no = !slotFree(db, listing, date, s, ignore); return <button type="button" key={s} className={cx('chip', s === slot && 'on')} aria-pressed={s === slot} disabled={no} title={no ? 'Not available' : undefined} onClick={() => set(date, s)}>{s}</button>; })}</div>}<p className="s mut mt8">Greyed days and times are taken, past or a Sunday.</p>{err && <Err>{err}</Err>}</div></div>;
}
function Visit({ id }: { id: string }) {
  const { db, user, act, open } = useStore(), nav = useNavigate(), l = listingOf(db, id), o = userOf(db, l.owner), close = () => open(null);
  const has = db.visits.find((v) => v.listing === id && v.seeker === user!.id && ['Requested', 'Confirmed', 'New time suggested'].includes(v.status));
  const [w, setW] = useState({ d: '', s: '' }), [msg, setMsg] = useState(''), [err, setErr] = useState(''), [st, set] = useState('form'), [vid, setVid] = useState('');
  if (st === 'done') return <Modal title="Visit requested" close={close}><Done art="done-visit" title="Waiting for the owner to confirm" foot={<><Btn onClick={() => { close(); nav(`/activity?tab=visits&id=${vid}`); }}>View visit</Btn><Btn kind="sec" onClick={close}>Close</Btn></>}>You asked to see {l.name} on {weekday(w.d)} at {w.s}. {o.name} can confirm or suggest another time. We will tell you in your notifications.</Done></Modal>;
  if (has) return <Modal title="You already have a visit" close={close} foot={<><Btn kind="sec" onClick={close}>Close</Btn><Btn onClick={() => { close(); nav(`/activity?tab=visits&id=${has.id}`); }}>View visit</Btn></>}><Summary l={l} /><p>{visitWhen(has)}. Status: {has.status.toLowerCase()}. You can change the time or cancel from Activity.</p></Modal>;
  const send = async () => { if (!w.d || !w.s) return setErr(w.d ? 'Choose a time' : 'Choose a day and a time'); set('busy'); await wait(); setVid(act.visit(user!.id, id, w.d, w.s, msg.trim())); set('done'); };
  return <Modal wide title="Schedule a visit" close={close} foot={<><Btn kind="sec" onClick={close}>Cancel</Btn><Btn busy={st === 'busy'} onClick={send}>Request visit</Btn></>}><Summary l={l} /><PickTime listing={id} date={w.d} slot={w.s} set={(d, s) => { setW({ d, s }); setErr(''); }} err={err} /><div className="box"><p className="b s">Your contact details</p><p className="s mut">{user!.name}, +91 {user!.phone}. {o.name} sees these to arrange the visit.</p></div><Field label="Message" opt><Area rows={2} maxLength={300} value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="For example, how many people are coming" /></Field></Modal>;
}
function Move({ id, by }: { id: string; by: 'seeker' | 'partner' }) {
  const { db, act, open, toast } = useStore(), v = db.visits.find((x) => x.id === id)!, [w, setW] = useState({ d: '', s: '' }), [err, setErr] = useState('');
  return <Modal wide title="Suggest another time" close={() => open(null)} foot={<><Btn kind="sec" onClick={() => open(null)}>Cancel</Btn><Btn onClick={() => { if (!w.d || !w.s) return setErr(w.d ? 'Choose a time' : 'Choose a day and a time'); act.visitAct(id, by, 'propose', { date: w.d, slot: w.s }); open(null); toast(`Sent. ${userOf(db, by === 'seeker' ? v.owner : v.seeker).name} needs to accept the new time.`); }}>Send new time</Btn></>}><Summary l={listingOf(db, v.listing)} /><p className="s">Now set for <b>{visitWhen(v)}</b></p><PickTime listing={v.listing} date={w.d} slot={w.s} set={(d, s) => { setW({ d, s }); setErr(''); }} err={err} /></Modal>;
}
function Reason({ m }: { m: any }) {
  const { open } = useStore(), [r, setR] = useState(''), [t, setT] = useState(''), [e, setE] = useState('');
  return <Modal title={m.title} close={() => open(null)} foot={<><Btn kind="sec" onClick={() => open(null)}>Go back</Btn><Btn kind={m.bad ? 'dan' : 'pri'} onClick={() => { const x = m.only ? t.trim() : [r === 'Other' ? '' : r, t.trim()].filter(Boolean).join('. '); if (!x && !m.optional) return setE('Choose or write a reason. The other person will see it.'); open(null); m.on(x); }}>{m.yes}</Btn></>}><p>{m.text}</p>{!m.only && <Radio name="Reason" cols={1} value={r} set={(v) => { setR(v); setE(''); }} ops={[...m.reasons, 'Other'].map((x: string) => [x] as [string])} />}<Field label={m.only ? m.label || 'Reason' : 'Add details'} opt={!m.only && r !== 'Other'} error={e || undefined}><Area rows={3} maxLength={400} value={t} onChange={(x) => { setT(x.target.value); setE(''); }} /></Field></Modal>;
}
function Report({ m }: { m: any }) {
  const { user, act, open } = useStore(), [r, setR] = useState(''), [t, setT] = useState(''), [e, setE] = useState(''), [ok, setOk] = useState(false);
  const rs = m.target === 'User' ? ['Asked for money before a visit', 'Rude or threatening messages', 'Didn’t come to visits', 'Not who they say they are'] : ['Photos don’t match', 'Wrong price', 'Space is already taken', 'Looks like a scam'];
  return <Modal title={ok ? 'Report sent' : `Report ${m.name}`} close={() => open(null)} foot={ok ? <Btn onClick={() => open(null)}>Close</Btn> : <><Btn kind="sec" onClick={() => open(null)}>Cancel</Btn><Btn onClick={() => { if (!r) return setE('Choose what is wrong'); act.report(user?.id || 'guest', m.target, m.id, r, t.trim()); setOk(true); }}>Send report</Btn></>}>{ok ? <p>Thank you. The Spacely team will look at it. {m.target === 'User' ? 'You can also block this person so they can’t message you.' : 'The partner won’t see who reported it.'}</p> : <><p className="mut">Tell us what is wrong. The other person won’t see your name.</p><Radio name="What is wrong" cols={1} value={r} set={(v) => { setR(v); setE(''); }} ops={rs.map((x) => [x] as [string])} />{e && <Err>{e}</Err>}<Field label="Details" opt><Area rows={3} maxLength={500} value={t} onChange={(x) => setT(x.target.value)} /></Field></>}</Modal>;
}
const WANT: Record<string, string> = { save: 'Log in to save this space', enquiry: 'Log in to send an enquiry', visit: 'Log in to schedule a visit', message: 'Log in to message the owner', list: 'Log in to list your space' };
function Auth({ want }: { want: string }) {
  const { open } = useStore(), nav = useNavigate(), go = (p: string) => { open(null); nav(p); };
  return <Modal title={WANT[want] || 'Log in to continue'} close={() => { setWant(null); open(null); }} foot={<><Btn kind="sec" onClick={() => go('/signup')}>Create account</Btn><Btn data-autofocus onClick={() => go('/login')}>Log in</Btn></>}><Illo name="auth-login" h={130} /><p>{want === 'list' ? 'A basic listing is free. After you log in, we will take you to the first step.' : 'It is free. After you log in, we will bring you back here to finish.'}</p></Modal>;
}
function Social({ by }: { by: string }) {
  const { db, open } = useStore(), { finish } = useGate();
  return <Modal title={`Continue with ${by}`} close={() => open(null)}><Note>This is a simulated {by} sign-in. No {by} account is used. Choose a demo person.</Note><div className="card lst">{db.users.filter((u) => ['priya', 'karthik', 'arjun', 'meena'].includes(u.id)).map((u) => <button type="button" className="li mid" key={u.id} onClick={() => { open(null); finish(u.id, true); }}><Avatar u={u} /><span className="f1"><span className="b blk">{u.name}</span><span className="s mut">{u.partner ? 'Partner' : 'Seeker'}, {u.email}</span></span></button>)}</div></Modal>;
}
function Share({ id }: { id: string }) {
  const { db, open, toast } = useStore(), l = listingOf(db, id), url = location.href.split('#')[0] + '#/property/' + id, text = `${l.name}, ${l.locality}: ${sqft(l.area)} for ${inr(l.rent)} a month`;
  const copy = async () => { try { await navigator.clipboard.writeText(url); toast('Link copied.'); open(null); } catch { (document.getElementById('shurl') as HTMLInputElement)?.select(); toast('Your browser blocked copying. The link is selected, so you can copy it yourself.', undefined, true); } };
  return <Modal title="Share this space" close={() => open(null)}><Summary l={l} /><label className="lab" htmlFor="shurl">Link</label><div className="row g8"><div className="inp"><input id="shurl" readOnly value={url} onFocus={(e) => e.target.select()} /></div><Btn icon={Copy} onClick={copy}>Copy</Btn></div><div className="row g8 wrap"><a className="btn sec sm" href={`https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`} target="_blank" rel="noreferrer"><Send size={18} aria-hidden="true" />WhatsApp</a><a className="btn sec sm" href={`mailto:?subject=${encodeURIComponent(l.name + ' on Spacely')}&body=${encodeURIComponent(text + '\n' + url)}`}><Mail size={18} aria-hidden="true" />Email</a></div></Modal>;
}
function Where() {
  const { db, act, open, toast } = useStore(), [st, set] = useState('');
  const pick = (a: string, geo: [number, number] | null = null) => { act.update((d) => { d.area = a; d.geo = geo; }); open(null); toast(a ? `Showing what is near ${a}.` : 'Showing all of Chennai.'); };
  const locate = () => { set('busy'); if (!navigator.geolocation) return set('denied'); navigator.geolocation.getCurrentPosition((p) => { const g: [number, number] = [p.coords.latitude, p.coords.longitude]; const best = LOCALITIES.map((a) => [a, Math.hypot(GEO[a][0] - g[0], GEO[a][1] - g[1])] as [string, number]).sort((a, b) => a[1] - b[1])[0]; if (best[1] > 0.6) return set('far'); pick(best[0], g); }, () => set('denied'), { timeout: 8000 }); };
  return <Modal title="Choose your area" close={() => open(null)}><Btn kind="sec" icon={LocateFixed} busy={st === 'busy'} onClick={locate}>Use my location</Btn>{st === 'denied' && <Err>We could not get your location. Allow location in your browser settings, or choose an area below.</Err>}{st === 'far' && <Err>You seem to be outside Chennai. Spacely covers Chennai for now, so choose an area below.</Err>}<div className="slots" role="group" aria-label="Areas"><button type="button" className={cx('chip', !db.area && 'on')} aria-pressed={!db.area} onClick={() => pick('')}>All of Chennai</button>{db.settings.localities.filter((x) => x.on).map(({ name }) => <button type="button" key={name} className={cx('chip', db.area === name && 'on')} aria-pressed={db.area === name} onClick={() => pick(name)}>{name}</button>)}</div><p className="xs mut">Your location stays on this device. We only use it to sort spaces by distance.</p></Modal>;
}
function Swap({ id }: { id: string }) {
  const { db, act, open, toast } = useStore(), l = listingOf(db, id);
  return <Modal title="Compare holds three spaces" close={() => open(null)}><p>Choose one to replace with {l.name}.</p><div className="card lst">{db.compare.map((x) => { const c = listingOf(db, x); return <button type="button" className="li mid" key={x} onClick={() => { act.replaceCompare(x, id); open(null); toast(`${l.name} replaced ${c.name}.`); }}><Pic src={cover(c)?.src} className="t44" /><span className="f1 b">{c.name}</span><span className="link s">Replace</span></button>; })}</div></Modal>;
}
function Viewer({ id, at }: { id: string; at: number }) {
  const { db, open } = useStore(), l = listingOf(db, id), ph = useMemo(() => photos(l), [l]), [i, set] = useState(at || 0), go = (k: number) => set((x) => (x + k + ph.length) % ph.length), x0 = useRef(0);
  useEffect(() => { const k = (e: KeyboardEvent) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); }; addEventListener('keydown', k); return () => removeEventListener('keydown', k); }, []);
  return <Modal bare title={`${l.name}, photo ${i + 1} of ${ph.length}`} close={() => open(null)}><div className="vw" onPointerDown={(e) => { x0.current = e.clientX; }} onPointerUp={(e) => { const d = e.clientX - x0.current; if (Math.abs(d) > 50 && ph.length > 1) go(d < 0 ? 1 : -1); }}><img key={i} src={ph[i].src} alt={ph[i].alt} draggable={false} />{ph.length > 1 && <><IconBtn icon={ChevronLeft} label="Previous photo" className="vl" onClick={() => go(-1)} /><IconBtn icon={ChevronRight} label="Next photo" className="vr" onClick={() => go(1)} /></>}</div><p className="s" aria-live="polite" style={{ textAlign: 'center' }}>{ph[i].alt}</p>{ph.length > 1 && <div className="vth">{ph.map((p, n) => <button type="button" key={p.id} aria-label={`Photo ${n + 1}`} aria-pressed={n === i} onClick={() => set(n)}><Pic src={p.src} /></button>)}</div>}</Modal>;
}
export function Dialogs() {
  const { modal: m, open, user } = useStore();
  if (!m) return null;
  const k = m.kind + (m.id || '') + (m.n || '');
  if (m.kind === 'confirm') return <Modal key={k} title={m.title} close={() => open(null)} foot={<><Btn kind="sec" data-autofocus onClick={() => open(null)}>{m.no || 'Cancel'}</Btn><Btn kind={m.bad ? 'dan' : 'pri'} onClick={() => { open(null); m.on(); }}>{m.yes}</Btn></>}><p>{m.text}</p></Modal>;
  if (m.kind === 'reason') return <Reason key={k} m={m} />;
  if (m.kind === 'report') return <Report key={k} m={m} />;
  if (m.kind === 'share') return <Share key={k} id={m.id!} />;
  if (m.kind === 'where') return <Where />;
  if (m.kind === 'swap') return <Swap id={m.id!} />;
  if (m.kind === 'social') return <Social by={m.id!} />;
  if (m.kind === 'photos') return <Viewer id={m.id!} at={m.at} />;
  if (m.kind === 'auth' && !user) return <Auth want={m.want || getWant()?.kind || ''} />;
  if (!user) return null;
  if (m.kind === 'enquiry') return <Enquiry key={k} id={m.id!} />;
  if (m.kind === 'visit') return <Visit key={k} id={m.id!} />;
  if (m.kind === 'move') return <Move key={k} id={m.id!} by={m.by} />;
  return null;
}
export const askLogin = () => setWant({ path: here() });
