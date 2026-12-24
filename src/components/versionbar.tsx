import { useState } from 'react';
import { ChevronLeft, ChevronRight, LayoutGrid } from 'lucide-react';
import { V0, VERSIONS, setVersion, useVersion } from '../lib/versions';
import { Modal, cx } from './ui';

const files = import.meta.glob('../assets/versions/*.webp', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const shot = (n: number) => files[`../assets/versions/${String(n).padStart(2, '0')}.webp`];
const ALL = [V0, ...VERSIONS], last = VERSIONS.length, name = (n: number) => (n ? `Version ${n}, ${ALL[n].name}` : V0.name);
/** Switches the whole site between versions. The page, the login and everything typed stay as they are. */
export function VersionBar() {
  const v = useVersion(), [o, setO] = useState(false), prev = v.n ? v.n - 1 : last, next = v.n === last ? 0 : v.n + 1;
  return <div className="vbar" role="region" aria-label="Design version"><button type="button" aria-label={`Previous: ${name(prev)}`} title={name(prev)} onClick={() => setVersion(prev)}><ChevronLeft size={20} aria-hidden="true" /></button>
    <button type="button" className="vbn" aria-haspopup="dialog" onClick={() => setO(true)}><LayoutGrid size={16} aria-hidden="true" /><span aria-live="polite">{v.n ? <><span className="vbd">Version </span>{v.n}<span className="vbd"> of {last}</span>: <b>{v.name}</b></> : <b>{v.name}</b>}</span><span className="vba">All versions</span></button>
    <button type="button" aria-label={`Next: ${name(next)}`} title={name(next)} onClick={() => setVersion(next)}><ChevronRight size={20} aria-hidden="true" /></button>
    {o && <Modal wide title="Choose a version" close={() => setO(false)}><ul className="vgr">{ALL.map((x) => <li key={x.n}><button type="button" className={cx(x.n === v.n && 'on')} aria-pressed={x.n === v.n} onClick={() => { setVersion(x.n); setO(false); }}>{shot(x.n) && <img src={shot(x.n)} alt="" width="320" height="200" loading="lazy" />}<span className="b blk">{x.n ? `${x.n}. ${x.name}` : x.name}</span><span className="s mut blk">{x.look}</span></button></li>)}</ul></Modal>}</div>;
}
