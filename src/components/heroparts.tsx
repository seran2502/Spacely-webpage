import { Link } from 'react-router-dom';
import type { Listing } from '../lib/types';
import { cover, inr } from '../lib/util';
import { Finder } from './search';
import { Pic } from './ui';

/** The words and search form the site opens with. */
export const Words = () => <div className="b1"><h1>Find space that fits your business</h1><p>Warehouses, storage, offices and parking around Chennai, direct from the people who run them.</p><Finder /></div>;
export const pick = (ls: Listing[], ids: string[]) => ids.map((id) => ls.find((l) => l.id === id)).filter((l): l is Listing => !!l);
/** A photo of a space, with its name and rent. */
export const Shot = ({ l, className }: { l: Listing; className?: string }) => <Link to={'/property/' + l.id} className={'hsh ' + (className || '')}><Pic src={cover(l)?.src} eager /><span className="hcp"><b>{l.name}</b><span>{inr(l.rent)} a month</span></span></Link>;
