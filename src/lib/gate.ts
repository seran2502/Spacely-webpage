import { useNavigate } from 'react-router-dom';
import { useStore } from './store';
import { listingOf } from './util';
/** What the person was trying to do before we asked them to log in. */
export type Want = { path: string; kind?: 'save' | 'enquiry' | 'visit' | 'message' | 'list'; id?: string; owner?: string };
const K = 'spacely-next';
export const getWant = (): Want | null => { try { return JSON.parse(sessionStorage.getItem(K) || 'null'); } catch { return null; } };
export const setWant = (w: Want | null) => (w ? sessionStorage.setItem(K, JSON.stringify(w)) : sessionStorage.removeItem(K));
export const here = () => location.hash.replace(/^#/, '') || '/';
export function useGate() {
  const { db, user, act, open, login, toast } = useStore(), nav = useNavigate();
  const run = (w: Want, uid: string) => {
    const me = db.users.find((u) => u.id === uid);
    if (w.kind === 'list') { login(uid, 'partner'); nav(me?.partner ? '/partner/add' : '/onboarding/partner'); return; }
    if (w.id && listingOf(db, w.id)?.owner === uid) { toast('This is your own listing. You can manage it in Spacely Partner.'); return; }
    if (me && !me.seeker) act.user(uid, (u) => { u.seeker = true; });
    if (w.kind === 'save' && !db.saved[uid]?.includes(w.id!)) { act.toggleSave(uid, w.id!); toast('Saved. You can find it in Saved.'); }
    if (w.kind === 'enquiry' || w.kind === 'visit') open({ kind: w.kind, id: w.id });
    if (w.kind === 'message') nav('/messages/' + act.thread(uid, w.id!));
  };
  return {
    need: (kind: NonNullable<Want['kind']>, id?: string) => { const w: Want = { path: here(), kind, id }; if (user) run(w, user.id); else { setWant(w); open({ kind: 'auth', want: kind }); } },
    /** Logs in and takes the person back to what they were doing. */
    finish: (uid: string, remember = false, to?: string) => {
      const w = getWant(), me = db.users.find((u) => u.id === uid); setWant(null);
      const partner = w?.path.startsWith('/partner') || (!w && !!me?.partner);
      login(uid, partner ? 'partner' : 'seeker', remember); nav(to || w?.path || (partner ? '/partner' : '/home'), { replace: true });
      if (w?.kind && !to) setTimeout(() => run(w, uid), 60);
    },
  };
}
