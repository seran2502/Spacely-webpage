import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../lib/store';
import type { Listing } from '../lib/types';
import { cover, inr } from '../lib/util';
import { live } from '../pages/public';
import { Finder } from './search';
import { Pic } from './ui';

/** The words every version opens with. `find={false}` leaves out the search form where the layout has its own way to search. */
export const Words = ({ children, find = true }: { children?: ReactNode; find?: boolean }) => <div className="b1"><h1>Find space that fits your business</h1><p>Warehouses, storage, offices and parking around Chennai, direct from the people who run them.</p>{find && <Finder />}{children}</div>;
export const useLive = () => { const { db } = useStore(); return live(db); };
export const pick = (ls: Listing[], ids: string[]) => ids.map((id) => ls.find((l) => l.id === id)).filter((l): l is Listing => !!l);
/** A photo of a space, with its name and rent. */
export const Shot = ({ l, className }: { l: Listing; className?: string }) => <Link to={'/property/' + l.id} className={'hsh ' + (className || '')}><Pic src={cover(l)?.src} eager /><span className="hcp"><b>{l.name}</b><span>{inr(l.rent)} a month</span></span></Link>;
