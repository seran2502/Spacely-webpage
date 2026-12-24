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
/** Drawings are made in the brand orange. A version of the design swaps those tones for its own. */
const drawn = import.meta.glob('../assets/images/illustrations/*.svg', { eager: true, query: '?raw', import: 'default' }) as Record<string, string>;
export function art(name: string, c?: { o: string; pri: string; apr: string }): string | undefined {
  const raw = drawn[`../assets/images/illustrations/${name}.svg`]; if (!raw || !c) return img('illustrations/' + name);
  return 'data:image/svg+xml,' + encodeURIComponent(raw.replace(/#FF5B37/gi, c.o).replace(/#C43A1C/gi, c.pri).replace(/#FFE1D3|#FFD3C2|#FFEDE4/gi, c.apr));
}
