// Every image in src/assets/images is picked up at build time. Add a file with the right name and it appears in the site.
const files = import.meta.glob('../assets/images/**/*.{webp,svg,png}', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const all: Record<string, string> = {};
for (const k in files) all[k.replace('../assets/images/', '').replace(/\.\w+$/, '')] = files[k];
export const img = (name: string): string | undefined => all[name];
const VIEWS = ['1-exterior', '2-interior', '3-interior-2', '4-facilities', '5-access'];
const LABEL = ['Outside and entrance', 'Main interior', 'Second view of the interior', 'Facilities', 'Loading and road access'];
export interface Photo { id: string; src: string; alt: string }
/** Photos for one property folder, with the cover first. */
export function folderPhotos(folder: string, name: string, cover = '2-interior'): Photo[] {
  const list = VIEWS.map((v, i) => ({ id: `${folder}/${v}`, src: all[`properties/${folder}/${v}`], alt: `${name}: ${LABEL[i].toLowerCase()}`, v })).filter((p) => p.src);
  return [...list.filter((p) => p.v === cover), ...list.filter((p) => p.v !== cover)].map(({ v, ...p }) => p);
}
