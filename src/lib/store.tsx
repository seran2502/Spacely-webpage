import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { DEMO_PASSWORD, seed, DAY } from './seed';
import type { DB, Listing, Notif, Side, User, Admin, Visit } from './types';
import { listingOf, uid, userOf, weekday, inr } from './util';
const KEY = 'spacely-web-demo-v3', SES = 'spacely-web-session', ADM = 'spacely-web-admin';
export interface Session { user: string; mode: 'seeker' | 'partner' }
export interface AdminSession { id: string; seen: number }
export type Modal = { kind: string; id?: string; [k: string]: any } | null;
export interface Toast { id: string; text: string; undo?: () => void; bad?: boolean }
// Passwords are never written to storage. A new password works until this tab is refreshed; after that the demo password works.
/** Set for a moment after logging out, so protected pages open the landing page and not the login page. */
let leftAt = 0;
export const justLeft = () => Date.now() - leftAt < 400;
const memory: Record<string, string> = {};
export const passwordOk = (user: User, p: string) => p === (memory[user.id] ?? DEMO_PASSWORD) || (!memory[user.id] && p === DEMO_PASSWORD);
export const rememberPassword = (id: string, p: string) => { memory[id] = p; };
const read = <T,>(s: Storage, k: string): T | null => { try { return JSON.parse(s.getItem(k) || 'null'); } catch { return null; } };
const note = (d: DB, to: string, side: Side, kind: Notif['kind'], title: string, text: string, link: string) => { const u = d.users.find((x) => x.id === to); if (u && ((kind === 'Enquiries' && !u.prefs.enquiries) || (kind === 'Visits' && !u.prefs.visits) || (kind === 'Messages' && !u.prefs.messages))) return; d.notifs.unshift({ id: uid('n'), to, side, kind, title, text, link, at: Date.now(), read: false }); };
/** Time-based changes: old enquiries expire, and partners hear about promotions that end soon. */
function tidy(d: DB) {
  d.enquiries.forEach((e) => { if (e.status === 'Awaiting response' && e.at < Date.now() - 14 * DAY) { e.status = 'Expired'; e.updated = e.at + 14 * DAY; e.history.push({ at: e.updated, by: 'Spacely', text: 'Expired after 14 days with no reply' }); } });
  d.promos.forEach((p) => { const id = 'end-' + p.id; if (p.end > Date.now() && p.end < Date.now() + 2 * DAY && !d.notifs.some((n) => n.id === id)) { note(d, p.owner, 'partner', 'Payments', 'Promotion ends soon', `${p.plan} for ${listingOf(d, p.listing).name} ends within 2 days.`, '/partner/promotions'); d.notifs[0].id = id; } });
  return d;
}
function load(): DB { try { const d = read<DB>(localStorage, KEY); if (d && d.v === 3) return tidy(d); } catch { /* storage is blocked */ } return tidy(seed()); }
const audit = (d: DB, by: string, text: string) => d.audit.unshift({ at: Date.now(), by, text });
const now = () => Date.now();
function make(up: (f: (d: DB) => void) => void) {
  const sys = (d: DB, listing: string, seeker: string) => { const l = listingOf(d, listing); let t = d.threads.find((x) => x.listing === listing && x.seeker === seeker); if (!t) { t = { id: uid('m'), listing, seeker, owner: l.owner, msgs: [], unread: {} }; d.threads.unshift(t); } return t; };
  return {
    update: up,
    toggleSave: (user: string, id: string) => up((d) => { const a = (d.saved[user] ??= []); const i = a.indexOf(id), l = listingOf(d, id); if (i < 0) { a.unshift(id); l.saves++; } else { a.splice(i, 1); l.saves = Math.max(0, l.saves - 1); } }),
    compare: (id: string) => up((d) => { const i = d.compare.indexOf(id); if (i >= 0) d.compare.splice(i, 1); else if (d.compare.length < 3) d.compare.push(id); }),
    replaceCompare: (old: string, id: string) => up((d) => { const i = d.compare.indexOf(old); if (i >= 0) d.compare[i] = id; }),
    viewed: (id: string, own: boolean) => up((d) => { d.recent = [id, ...d.recent.filter((x) => x !== id)].slice(0, 8); if (!own) { const l = listingOf(d, id); l.views[6]++; } }),
    searched: (q: string) => up((d) => { d.searches = [q, ...d.searches.filter((x) => x.toLowerCase() !== q.toLowerCase())].slice(0, 5); }),
    enquire: (seeker: string, listing: string, v: { area: number; from: string; months: number; kind: string; biz: string; msg: string }) => { const id = uid('e'); up((d) => { const l = listingOf(d, listing), u = userOf(d, seeker); d.enquiries.unshift({ id, listing, seeker, owner: l.owner, ...v, status: 'Awaiting response', at: now(), updated: now(), reason: '', history: [{ at: now(), by: u.name, text: 'Enquiry sent' }] }); note(d, l.owner, 'partner', 'Enquiries', 'New enquiry', `${u.name} asked about ${l.name}.`, `/partner/enquiries?id=${id}`); }); return id; },
    withdraw: (id: string) => up((d) => { const e = d.enquiries.find((x) => x.id === id)!; const u = userOf(d, e.seeker); e.status = 'Withdrawn'; e.updated = now(); e.history.push({ at: now(), by: u.name, text: 'Withdrawn' }); note(d, e.owner, 'partner', 'Enquiries', 'Enquiry withdrawn', `${u.name} withdrew the enquiry for ${listingOf(d, e.listing).name}.`, `/partner/enquiries?id=${id}`); }),
    answerEnquiry: (id: string, status: 'Accepted' | 'Declined' | 'Closed', reason = '') => up((d) => { const e = d.enquiries.find((x) => x.id === id)!, o = userOf(d, e.owner), l = listingOf(d, e.listing); e.status = status; e.reason = reason; e.updated = now(); e.history.push({ at: now(), by: o.name, text: status + (reason ? `: ${reason}` : '') }); note(d, e.seeker, 'seeker', 'Enquiries', `Enquiry ${status.toLowerCase()}`, `${o.name} ${status.toLowerCase()} your enquiry for ${l.name}.${reason ? ' ' + reason : ''}`, `/activity?tab=enquiries&id=${id}`); }),
    suggestOther: (id: string, listing: string) => up((d) => { const e = d.enquiries.find((x) => x.id === id)!, o = userOf(d, e.owner), alt = listingOf(d, listing), t = sys(d, e.listing, e.seeker); t.msgs.push({ id: uid('x'), from: e.owner, text: `Another space of mine may suit you: ${alt.name}, ${alt.locality}, ${inr(alt.rent)} a month.`, at: now(), state: 'Delivered' }); t.unread[e.seeker] = (t.unread[e.seeker] || 0) + 1; e.history.push({ at: now(), by: o.name, text: `Suggested ${alt.name}` }); note(d, e.seeker, 'seeker', 'Enquiries', 'Another space suggested', `${o.name} suggested ${alt.name}.`, `/property/${alt.id}`); }),
    visit: (seeker: string, listing: string, date: string, slot: string, msg: string) => { const id = uid('v'); up((d) => { const l = listingOf(d, listing), u = userOf(d, seeker); d.visits.unshift({ id, listing, seeker, owner: l.owner, date, slot, msg, status: 'Requested', at: now(), updated: now(), reason: '', history: [{ at: now(), by: u.name, text: `Asked for ${weekday(date)}, ${slot}` }] }); note(d, l.owner, 'partner', 'Visits', 'Visit requested', `${u.name} wants to visit ${l.name} on ${weekday(date)}, ${slot}.`, `/partner/visits?id=${id}`); }); return id; },
    visitAct: (id: string, by: 'seeker' | 'partner', act: 'confirm' | 'propose' | 'accept' | 'cancel' | 'complete' | 'missed', o: { date?: string; slot?: string; reason?: string } = {}) => up((d) => {
      const v = d.visits.find((x) => x.id === id) as Visit, l = listingOf(d, v.listing), me = userOf(d, by === 'seeker' ? v.seeker : v.owner), other = by === 'seeker' ? v.owner : v.seeker, side = by === 'seeker' ? 'partner' : 'seeker', link = side === 'partner' ? `/partner/visits?id=${id}` : `/activity?tab=visits&id=${id}`;
      const say = (t: string, x: string) => note(d, other, side, 'Visits', t, x, link);
      v.updated = now();
      if (act === 'confirm') { v.status = 'Confirmed'; say('Visit confirmed', `${me.name} confirmed ${l.name}, ${weekday(v.date)}, ${v.slot}.`); }
      if (act === 'propose') { v.alt = { date: o.date!, slot: o.slot!, by }; v.status = 'New time suggested'; say(by === 'seeker' ? 'Visit rescheduled' : 'New time suggested', `${me.name} suggested ${weekday(o.date!)}, ${o.slot} for ${l.name}.`); }
      if (act === 'accept' && v.alt) { v.date = v.alt.date; v.slot = v.alt.slot; delete v.alt; v.status = 'Confirmed'; say('Visit confirmed', `${me.name} accepted ${weekday(v.date)}, ${v.slot} for ${l.name}.`); }
      if (act === 'cancel') { v.status = 'Cancelled'; delete v.alt; v.reason = o.reason || ''; say('Visit cancelled', `${me.name} cancelled the visit to ${l.name}.${v.reason ? ' ' + v.reason : ''}`); }
      if (act === 'complete') { v.status = 'Completed'; say('Visit completed', `${me.name} marked your visit to ${l.name} as completed.`); }
      v.history.push({ at: now(), by: me.name, text: { confirm: 'Confirmed', propose: `Suggested ${o.date ? weekday(o.date) : ''}, ${o.slot}`, accept: 'Accepted the new time', cancel: 'Cancelled' + (o.reason ? `: ${o.reason}` : ''), complete: 'Marked as completed', missed: 'Marked as missed' }[act] });
    }),
    thread: (seeker: string, listing: string) => { let id = ''; up((d) => { id = sys(d, listing, seeker).id; }); return id; },
    send: (thread: string, from: string, text: string, image?: string) => up((d) => { const t = d.threads.find((x) => x.id === thread)!, to = from === t.seeker ? t.owner : t.seeker, u = userOf(d, from), other = userOf(d, to); t.msgs.push({ id: uid('x'), from, text, image, at: now(), state: other.blocked.includes(from) ? 'Sent' : 'Delivered' }); d.threads = [t, ...d.threads.filter((x) => x !== t)]; if (other.blocked.includes(from)) return; t.unread[to] = (t.unread[to] || 0) + 1; note(d, to, to === t.seeker ? 'seeker' : 'partner', 'Messages', 'New message', `${u.name}: ${text ? text.slice(0, 60) : 'Sent a photo'}`, to === t.seeker ? `/messages/${t.id}` : `/partner/messages/${t.id}`); }),
    readThread: (thread: string, me: string) => up((d) => { const t = d.threads.find((x) => x.id === thread); if (!t) return; t.unread[me] = 0; t.msgs.forEach((m) => { if (m.from !== me && m.state === 'Delivered') m.state = 'Read'; }); }),
    block: (me: string, other: string) => up((d) => { const u = userOf(d, me), i = u.blocked.indexOf(other); if (i < 0) u.blocked.push(other); else u.blocked.splice(i, 1); }),
    report: (by: string, target: 'Listing' | 'User', ref: string, reason: string, text: string) => up((d) => { const id = uid('r'), u = d.users.find((x) => x.id === by); d.reports.unshift({ id, target, ref, by, reason, text, evidence: 'Written description only', at: now(), status: 'Open', reviewer: '', history: [{ at: now(), by: u?.name || 'Guest', text: 'Report sent' }] }); note(d, 'admin', 'admin', 'Listings', 'New report', `${target === 'Listing' ? listingOf(d, ref).name : userOf(d, ref).name}: ${reason}`, `/admin/reports/${id}`); }),
    readNotif: (id: string) => up((d) => { const n = d.notifs.find((x) => x.id === id); if (n) n.read = true; }),
    readAll: (to: string, side: Side) => up((d) => d.notifs.forEach((n) => { if (n.to === to && n.side === side) n.read = true; })),
    saveListing: (l: Listing) => up((d) => { const i = d.listings.findIndex((x) => x.id === l.id); if (i < 0) d.listings.push(l); else d.listings[i] = l; }),
    submitListing: (id: string) => up((d) => { const l = listingOf(d, id), u = userOf(d, l.owner), again = l.history.length > 0; l.status = 'Under review'; l.reason = ''; l.step = 8; l.history.push({ at: now(), by: u.name, text: again ? 'Sent for review again' : 'Sent for review' }); note(d, 'admin', 'admin', 'Listings', again ? 'Listing sent again' : 'Listing to review', `${l.name} by ${u.name}`, `/admin/listings/${id}`); note(d, l.owner, 'partner', 'Listings', 'Listing sent for review', `We will check ${l.name} and tell you here.`, '/partner/listings?tab=Under review'); }),
    setListing: (id: string, by: string, status: Listing['status'], text: string) => up((d) => { const l = listingOf(d, id); l.status = status; l.history.push({ at: now(), by, text }); }),
    duplicate: (id: string) => { const n = uid('listing-'); up((d) => { const l = listingOf(d, id); d.listings.push({ ...structuredClone(l), id: n, name: `${l.name} (copy)`, status: 'Draft', verified: false, folder: '', uploads: [], order: [], views: [0, 0, 0, 0, 0, 0, 0], saves: 0, created: now(), published: 0, step: 6, declared: false, docs: [], reason: '', history: [] }); }); return n; },
    removeListing: (id: string) => up((d) => { d.listings = d.listings.filter((l) => l.id !== id); d.compare = d.compare.filter((x) => x !== id); d.recent = d.recent.filter((x) => x !== id); for (const k in d.saved) d.saved[k] = d.saved[k].filter((x) => x !== id); }),
    pay: (user: string, listing: string, kind: 'Verification' | 'Promotion', plan: string, amount: number, method: string, ok: boolean, days = 0, docs: { kind: string; file: string }[] = []) => { const id = uid('p'); up((d) => {
      const l = listingOf(d, listing), u = userOf(d, user); d.payments.unshift({ id, txn: 'SPDEMO' + String(now()).slice(-7), user, listing, kind, plan, amount, method, at: now(), status: ok ? 'Successful' : 'Failed', refund: '' });
      if (!ok) return; note(d, user, 'partner', 'Payments', 'Payment confirmed', `${inr(amount)} for ${plan}, ${l.name}.`, '/partner/account?tab=payments');
      if (kind === 'Verification') { const v = uid('vr'); d.verifs.unshift({ id: v, listing, owner: user, at: now(), status: 'Pending', docs, payment: id, reason: '', checks: [], history: [{ at: now(), by: u.name, text: 'Paid and sent documents' }] }); note(d, 'admin', 'admin', 'Listings', 'Verification request', `${l.name} by ${u.name}`, `/admin/verification/${v}`); }
      else { const cur = d.promos.filter((p) => p.listing === listing && p.end > now()).sort((a, b) => b.end - a.end)[0], start = cur ? cur.end : now(); d.promos.unshift({ id: uid('b'), listing, owner: user, plan, start, end: start + days * DAY, payment: id, days: [], clicks: 0 }); note(d, user, 'partner', 'Payments', 'Promotion active', `${l.name} is promoted with ${plan}.`, '/partner/promotions'); } }); return id; },
    resendDocs: (id: string, docs: { kind: string; file: string }[]) => up((d) => { const v = d.verifs.find((x) => x.id === id)!, u = userOf(d, v.owner); v.docs = docs; v.status = 'Pending'; v.reason = ''; v.history.push({ at: now(), by: u.name, text: 'Sent new documents' }); note(d, 'admin', 'admin', 'Listings', 'New documents', `${listingOf(d, v.listing).name} by ${u.name}`, `/admin/verification/${id}`); }),
    decideListing: (id: string, by: string, act: 'Approve' | 'Reject' | 'Request changes' | 'Suspend' | 'Restore', reason = '') => up((d) => { const l = listingOf(d, id); l.status = ({ Approve: 'Live', Reject: 'Rejected', 'Request changes': 'Changes required', Suspend: 'Suspended', Restore: 'Live' } as const)[act]; l.reason = act === 'Approve' || act === 'Restore' ? '' : reason; if (act === 'Approve') l.published = now(); const past = { Approve: 'Approved', Reject: 'Rejected', 'Request changes': 'Asked for changes', Suspend: 'Suspended', Restore: 'Restored' }[act]; l.history.push({ at: now(), by, text: past + (reason ? `: ${reason}` : '') }); audit(d, by, `${past} ${act === 'Request changes' ? 'on ' : ''}${l.name}`); note(d, l.owner, 'partner', 'Listings', { Approve: 'Listing approved', Reject: 'Listing rejected', 'Request changes': 'Changes needed', Suspend: 'Listing suspended', Restore: 'Listing restored' }[act], act === 'Approve' ? `${l.name} is live and shows in search.` : act === 'Restore' ? `${l.name} shows in search again.` : `${l.name}: ${reason}`, `/partner/listings?tab=${l.status === 'Rejected' ? 'Changes required' : l.status}`); }),
    decideVerif: (id: string, by: string, act: 'Approved' | 'Rejected' | 'More information needed', reason = '') => up((d) => { const v = d.verifs.find((x) => x.id === id)!, l = listingOf(d, v.listing); v.status = act; v.reason = reason; v.history.push({ at: now(), by, text: act + (reason ? `: ${reason}` : '') }); if (act === 'Approved') l.verified = true; audit(d, by, `${act} verification for ${l.name}`); note(d, v.owner, 'partner', 'Listings', act === 'Approved' ? 'Verification approved' : act === 'Rejected' ? 'Verification rejected' : 'More documents needed', act === 'Approved' ? `${l.name} now shows the Verified badge.` : `${l.name}: ${reason}`, '/partner/verification'); }),
    checks: (id: string, checks: string[]) => up((d) => { d.verifs.find((x) => x.id === id)!.checks = checks; }),
    userStatus: (id: string, by: string, status: 'Active' | 'Suspended', reason: string) => up((d) => { const u = userOf(d, id); u.status = status; audit(d, by, `${status === 'Suspended' ? 'Suspended' : 'Restored'} the account of ${u.name}${reason ? `: ${reason}` : ''}`); }),
    reportAct: (id: string, by: string, act: 'take' | 'Resolved' | 'Dismissed', text = '', reviewer = '') => up((d) => { const r = d.reports.find((x) => x.id === id)!; if (act === 'take') { r.reviewer = reviewer || by; r.status = 'In review'; } else r.status = act; r.history.push({ at: now(), by, text: act === 'take' ? `Assigned to ${r.reviewer}` : `${act}${text ? `: ${text}` : ''}` }); audit(d, by, `${act === 'take' ? 'Assigned' : act} report ${r.id}`); }),
    ticket: (user: string, email: string, subject: string, topic: string, text: string) => { const id = uid('t'); up((d) => { d.tickets.unshift({ id, user, email, subject, topic, priority: 'Normal', status: 'Open', at: now(), msgs: [{ by: user || 'guest', text, at: now() }] }); note(d, 'admin', 'admin', 'Messages', 'Support ticket', subject, `/admin/support/${id}`); }); return id; },
    ticketAct: (id: string, by: string, o: { reply?: string; status?: 'Open' | 'In progress' | 'Resolved'; priority?: 'Low' | 'Normal' | 'High' }) => up((d) => { const t = d.tickets.find((x) => x.id === id)!; if (o.reply) { t.msgs.push({ by: 'admin', text: o.reply, at: now() }); if (t.status === 'Open') t.status = 'In progress'; const u = d.users.find((x) => x.id === t.user); if (u) note(d, u.id, u.seeker ? 'seeker' : 'partner', 'Messages', 'Support replied', t.subject, `/support/tickets/${id}`); } if (o.status) { t.status = o.status; audit(d, by, `Set ticket "${t.subject}" to ${o.status}`); } if (o.priority) t.priority = o.priority; }),
    ticketReply: (id: string, user: string, text: string) => up((d) => { const t = d.tickets.find((x) => x.id === id)!; t.msgs.push({ by: user, text, at: now() }); if (t.status === 'Resolved') t.status = 'Open'; note(d, 'admin', 'admin', 'Messages', 'Reply on a ticket', t.subject, `/admin/support/${id}`); }),
    refund: (id: string, by: string, state: 'Requested' | 'Refunded') => up((d) => { const p = d.payments.find((x) => x.id === id)!; p.refund = state; if (state === 'Refunded') { audit(d, by, `Refunded ${inr(p.amount)}, ${p.txn} (simulated)`); note(d, p.user, 'partner', 'Payments', 'Payment refunded', `${inr(p.amount)} for ${p.plan} (simulated).`, '/partner/account?tab=payments'); } }),
    settings: (by: string, text: string, f: (d: DB) => void) => up((d) => { f(d); audit(d, by, text); }),
    user: (id: string, f: (u: User) => void) => up((d) => f(userOf(d, id))),
  };
}
export type Acts = ReturnType<typeof make>;
interface Ctx { db: DB; act: Acts; session: Session | null; user: User | null; admin: Admin | null; login: (u: string, m: 'seeker' | 'partner', remember?: boolean) => void; signup: (u: Partial<User>) => string; mode: (m: 'seeker' | 'partner') => void; logout: () => void; adminLogin: (id: string) => void; adminLogout: () => void; reset: () => void; modal: Modal; open: (m: Modal) => void; toasts: Toast[]; toast: (t: string, undo?: () => void, bad?: boolean) => void; closeToast: (id: string) => void; online: boolean; setOnline: (b: boolean) => void }
const C = createContext<Ctx>(null!);
export const useStore = () => useContext(C);
export function StoreProvider({ children }: { children: ReactNode }) {
  const [db, setDb] = useState<DB>(load);
  const ref = useRef(db);
  const [session, setSession] = useState<Session | null>(() => read<Session>(sessionStorage, SES) ?? read<Session>(localStorage, SES));
  const [adm, setAdm] = useState<AdminSession | null>(() => read<AdminSession>(sessionStorage, ADM));
  const [modal, open] = useState<Modal>(null);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [online, setOnline] = useState(() => navigator.onLine);
  const toast = useCallback((text: string, undo?: () => void, bad?: boolean) => { const id = uid('o'); setToasts((t) => [...t.slice(-1), { id, text, undo, bad }]); setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), undo ? 7000 : 4500); }, []);
  const commit = useCallback((d: DB) => { ref.current = d; setDb(d); try { localStorage.setItem(KEY, JSON.stringify(d)); } catch { toast('Your browser storage is full, so this change won’t survive a refresh. Remove a few photos or reset the demo data.', undefined, true); } }, [toast]);
  const up = useCallback((f: (d: DB) => void) => { const d = structuredClone(ref.current); f(d); commit(d); }, [commit]);
  const act = useMemo(() => make(up), [up]);
  useEffect(() => {
    const s = (e: StorageEvent) => { if (e.key === KEY && e.newValue) { const d = JSON.parse(e.newValue); ref.current = d; setDb(d); } if (e.key === SES && !e.newValue && e.oldValue) { const u = JSON.parse(e.oldValue).user; setSession((x) => { if (x?.user !== u) return x; leftAt = Date.now(); sessionStorage.removeItem(SES); return null; }); } };
    const on = () => setOnline(true), off = () => setOnline(false);
    addEventListener('storage', s); addEventListener('online', on); addEventListener('offline', off);
    return () => { removeEventListener('storage', s); removeEventListener('online', on); removeEventListener('offline', off); };
  }, []);
  const put = (s: Session | null, remember = !!localStorage.getItem(SES)) => { setSession(s); sessionStorage.removeItem(SES); if (!s) { localStorage.removeItem(SES); return; } sessionStorage.setItem(SES, JSON.stringify(s)); if (remember) localStorage.setItem(SES, JSON.stringify(s)); };
  const admin = db.admins.find((a) => a.id === adm?.id && a.status === 'Active') || null;
  const value: Ctx = {
    db, act, session, user: (session && db.users.find((u) => u.id === session.user && u.status === 'Active')) || null, admin,
    login: (u, m, remember) => put({ user: u, mode: m }, remember),
    signup: (u) => { const id = uid('u'); up((d) => { d.users.push({ id, name: '', email: '', phone: '', photo: false, seeker: false, partner: false, status: 'Active', joined: now(), kind: 'Individual', biz: '', locality: '', about: '', relation: '', need: { type: '', area: '', budget: '', from: '' }, prefs: { enquiries: true, visits: true, messages: true, offers: false }, blocked: [], verifiedContact: true, ...u }); }); return id; },
    mode: (m) => session && put({ ...session, mode: m }), logout: () => { leftAt = Date.now(); put(null); open(null); },
    adminLogin: (id) => { const s = { id, seen: now() }; sessionStorage.setItem(ADM, JSON.stringify(s)); setAdm(s); }, adminLogout: () => { sessionStorage.removeItem(ADM); setAdm(null); open(null); },
    reset: () => { commit(tidy(seed())); put(null); sessionStorage.clear(); setAdm(null); open(null); },
    modal, open, toasts, toast, closeToast: (id) => setToasts((t) => t.filter((x) => x.id !== id)), online, setOnline,
  };
  return <C.Provider value={value}>{children}</C.Provider>;
}
/** Marks notifications for the current person. */
export const useNotifs = (side: Side) => { const { db, user, admin } = useStore(); const to = side === 'admin' ? 'admin' : user?.id; const list = db.notifs.filter((n) => n.to === to && n.side === side); return { list, unread: list.filter((n) => !n.read).length, who: to || (admin ? 'admin' : '') }; };
