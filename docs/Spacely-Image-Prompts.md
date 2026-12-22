# Spacely image prompts

**44 of 102 assets are ready. 58 photographs are not generated yet.** The image tool ran out of its monthly allowance after two pictures, and those two could not be downloaded from where this project was built, so they are counted as not generated.

| Group | Asked | Ready | Not generated |
|---|---:|---:|---:|
| Landing page hero | 1 | 0 | 1 |
| Category photos | 6 | 0 | 6 |
| Property photos | 60 | 16 | 44 |
| Profile photos | 10 | 6 | 4 |
| Marketing photos | 3 | 0 | 3 |
| Sign-in illustrations | 4 | 4 | 0 |
| Role illustrations | 2 | 2 | 0 |
| Empty-state illustrations | 10 | 10 | 0 |
| Success and error illustrations | 6 | 6 | 0 |
| **Total** | **102** | **44** | **58** |

## What the site shows until the photos are made

- **Hero:** the loading area photo of Ambattur Warehouse.
- **Categories:** a photo of one property in that category.
- **Properties:** every property has at least one photo of its own. Only Ambattur Warehouse has all five. The gallery shows the photos that exist and never repeats one to fill a gap.
- **Profiles:** initials.
- **Marketing:** an existing loading dock photo and the partner illustration. The agreement photo has no stand-in, so its place on How it works stays empty.

## How to add a photo

1. Generate it with the prompt below. Where a reference is named, give the tool that photo too, so all five look like the same building.
2. Save it as WebP at the size shown, with the exact file name.
3. Put it in `src/assets/images/`, in the folder shown.
4. Run `npm run build`. The site finds the file by its name. No code change is needed.
5. Run `node tools/manifest.mjs` to bring this list up to date.

If you opened the site before adding the photos of Meena or Latha, use **Reset demo data** in the footer once.

## Landing page hero

### `hero/landing-hero.webp`

- **Status:** NOT GENERATED
- **Size:** 1920 × 824 px, WebP
- **Shown on:** Landing page hero

```text
Photorealistic wide-angle architectural photograph of a modern commercial warehouse in Tamil Nadu, India, large industrial metal structure, open loading entrance, organised storage pallets, realistic concrete floor, delivery truck near the entrance, warm natural morning light, professional architectural photography, clean premium composition, commercial logistics environment, realistic textures, generous negative space on the left for website headline, no text, no watermark, cinematic 21:9 composition.
```

## Property categories

### `categories/warehouse.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Category tiles

```text
Spacious Indian logistics warehouse interior, organised industrial racks, stacked pallets, high metal ceiling, natural skylight, clean concrete flooring, realistic commercial architectural photography. No text, no logos, no watermark.
```

### `categories/storage.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Category tiles

```text
Small secure commercial storage unit in India, organised cardboard boxes, metal shutter entrance, clean flooring, practical storage environment, natural lighting. No text, no logos, no watermark.
```

### `categories/office.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Category tiles

```text
Modern furnished commercial office in Chennai, ergonomic desks, glass meeting room, indoor plants, natural daylight, realistic Indian business environment. No text, no logos, no watermark.
```

### `categories/parking.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Category tiles

```text
Covered commercial parking facility in Chennai, clearly marked parking bays, concrete pillars, realistic Indian vehicles, bright natural lighting. No text, no logos, no watermark.
```

### `categories/industrial-shed.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Category tiles

```text
Large industrial shed in Tamil Nadu, steel truss roof, wide shutter entrance, concrete flooring, practical manufacturing environment, realistic industrial estate. No text, no logos, no watermark.
```

### `categories/commercial-space.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Category tiles

```text
Ground-floor commercial retail space in Chennai, glass frontage, empty flexible interior, street-facing entrance, realistic Indian urban surroundings. No text, no logos, no watermark.
```

## Ambattur Warehouse

### `properties/ambattur-warehouse/1-exterior.webp`

- **Status:** Ready (1200 × 900 px)
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Ambattur Warehouse: cards and gallery photo 1

```text
Photorealistic photo of Ambattur Warehouse, Ambattur Industrial Estate, Chennai, India: a mid-size warehouse with light grey corrugated metal walls, a dark blue steel portal frame, white blockwork to waist height, polished grey concrete floor and grey roller shutters. Exterior and entrance: front facade with one wide open grey roller shutter, concrete forecourt, neem tree beside the building. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

### `properties/ambattur-warehouse/2-interior.webp`

- **Status:** Ready (796 × 374 px, smaller than asked)
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Ambattur Warehouse: cards and gallery photo 2
- **Reference:** `properties/ambattur-warehouse/1-exterior.webp`

```text
Another photo of the same property as the reference, same materials and colours. Photorealistic photo of Ambattur Warehouse, Ambattur Industrial Estate, Chennai, India: a mid-size warehouse with light grey corrugated metal walls, a dark blue steel portal frame, white blockwork to waist height, polished grey concrete floor and grey roller shutters. Main interior: wide empty hall, dark blue steel columns and trusses, skylights. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

### `properties/ambattur-warehouse/3-interior-2.webp`

- **Status:** Ready (1200 × 900 px)
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Ambattur Warehouse: cards and gallery photo 3
- **Reference:** `properties/ambattur-warehouse/1-exterior.webp`

```text
Another photo of the same property as the reference, same materials and colours. Photorealistic photo of Ambattur Warehouse, Ambattur Industrial Estate, Chennai, India: a mid-size warehouse with light grey corrugated metal walls, a dark blue steel portal frame, white blockwork to waist height, polished grey concrete floor and grey roller shutters. Second interior angle: a rented bay marked with yellow floor lines, a few pallets along the white blockwork wall. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

### `properties/ambattur-warehouse/4-facilities.webp`

- **Status:** Ready (800 × 600 px, smaller than asked)
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Ambattur Warehouse: cards and gallery photo 4
- **Reference:** `properties/ambattur-warehouse/1-exterior.webp`

```text
Another photo of the same property as the reference, same materials and colours. Photorealistic photo of Ambattur Warehouse, Ambattur Industrial Estate, Chennai, India: a mid-size warehouse with light grey corrugated metal walls, a dark blue steel portal frame, white blockwork to waist height, polished grey concrete floor and grey roller shutters. Facilities: orange diesel generator and electrical panel in a small open plant area beside the grey metal wall. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

### `properties/ambattur-warehouse/5-access.webp`

- **Status:** Ready (1200 × 900 px)
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Ambattur Warehouse: cards and gallery photo 5
- **Reference:** `properties/ambattur-warehouse/1-exterior.webp`

```text
Another photo of the same property as the reference, same materials and colours. Photorealistic photo of Ambattur Warehouse, Ambattur Industrial Estate, Chennai, India: a mid-size warehouse with light grey corrugated metal walls, a dark blue steel portal frame, white blockwork to waist height, polished grey concrete floor and grey roller shutters. Loading entrance: raised loading dock with yellow edge stripes and a white medium truck backed in. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

## Guindy Commercial Space

### `properties/guindy-commercial-space/1-exterior.webp`

- **Status:** Ready (796 × 355 px, smaller than asked)
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Guindy Commercial Space: cards and gallery photo 1

```text
Photorealistic photo of Guindy Commercial Space, Guindy Industrial Estate, Chennai, India: a two-storey renovated industrial building with off-white plaster walls, dark green steel window frames, a dark green awning and terracotta-tiled front steps. Exterior and entrance: street front with dark green awning and tall glazed entrance. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

### `properties/guindy-commercial-space/2-interior.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Guindy Commercial Space: cards and gallery photo 2
- **Reference:** `properties/guindy-commercial-space/1-exterior.webp`

```text
Another photo of the same property as the reference, same materials and colours. Photorealistic photo of Guindy Commercial Space, Guindy Industrial Estate, Chennai, India: a two-storey renovated industrial building with off-white plaster walls, dark green steel window frames, a dark green awning and terracotta-tiled front steps. Main interior: open ground floor hall, off-white walls, dark green window grid, pale grey tiled floor. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

### `properties/guindy-commercial-space/3-interior-2.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Guindy Commercial Space: cards and gallery photo 3
- **Reference:** `properties/guindy-commercial-space/1-exterior.webp`

```text
Another photo of the same property as the reference, same materials and colours. Photorealistic photo of Guindy Commercial Space, Guindy Industrial Estate, Chennai, India: a two-storey renovated industrial building with off-white plaster walls, dark green steel window frames, a dark green awning and terracotta-tiled front steps. Second interior angle: view to a mezzanine with a dark green steel stair and railing. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

### `properties/guindy-commercial-space/4-facilities.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Guindy Commercial Space: cards and gallery photo 4
- **Reference:** `properties/guindy-commercial-space/1-exterior.webp`

```text
Another photo of the same property as the reference, same materials and colours. Photorealistic photo of Guindy Commercial Space, Guindy Industrial Estate, Chennai, India: a two-storey renovated industrial building with off-white plaster walls, dark green steel window frames, a dark green awning and terracotta-tiled front steps. Facilities: clean washroom corridor and pantry counter with terracotta tiles. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

### `properties/guindy-commercial-space/5-access.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Guindy Commercial Space: cards and gallery photo 5
- **Reference:** `properties/guindy-commercial-space/1-exterior.webp`

```text
Another photo of the same property as the reference, same materials and colours. Photorealistic photo of Guindy Commercial Space, Guindy Industrial Estate, Chennai, India: a two-storey renovated industrial building with off-white plaster walls, dark green steel window frames, a dark green awning and terracotta-tiled front steps. Parking: small paved forecourt with parked scooters and two cars beside the building. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

## Red Hills Storage

### `properties/red-hills-storage/1-exterior.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Red Hills Storage: cards and gallery photo 1

```text
Photorealistic photo of Red Hills Storage, Red Hills, north Chennai, India: a single-storey self-storage building with cream walls, bright yellow roller doors and a blue sheet roof. Exterior and entrance: cream building with a row of yellow roller doors and a blue roof, gravel yard. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

### `properties/red-hills-storage/2-interior.webp`

- **Status:** Ready (800 × 600 px, smaller than asked)
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Red Hills Storage: cards and gallery photo 2
- **Reference:** `properties/red-hills-storage/1-exterior.webp`

```text
Another photo of the same property as the reference, same materials and colours. Photorealistic photo of Red Hills Storage, Red Hills, north Chennai, India: a single-storey self-storage building with cream walls, bright yellow roller doors and a blue sheet roof. Main interior: clean corridor of yellow roller doors, skylights, grey floor. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

### `properties/red-hills-storage/3-interior-2.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Red Hills Storage: cards and gallery photo 3
- **Reference:** `properties/red-hills-storage/1-exterior.webp`

```text
Another photo of the same property as the reference, same materials and colours. Photorealistic photo of Red Hills Storage, Red Hills, north Chennai, India: a single-storey self-storage building with cream walls, bright yellow roller doors and a blue sheet roof. Second interior angle: one open yellow unit holding neatly stacked plain cardboard boxes. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

### `properties/red-hills-storage/4-facilities.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Red Hills Storage: cards and gallery photo 4
- **Reference:** `properties/red-hills-storage/1-exterior.webp`

```text
Another photo of the same property as the reference, same materials and colours. Photorealistic photo of Red Hills Storage, Red Hills, north Chennai, India: a single-storey self-storage building with cream walls, bright yellow roller doors and a blue sheet roof. Facilities: row of flatbed trolleys and a CCTV camera on a cream wall by the entrance. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

### `properties/red-hills-storage/5-access.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Red Hills Storage: cards and gallery photo 5
- **Reference:** `properties/red-hills-storage/1-exterior.webp`

```text
Another photo of the same property as the reference, same materials and colours. Photorealistic photo of Red Hills Storage, Red Hills, north Chennai, India: a single-storey self-storage building with cream walls, bright yellow roller doors and a blue sheet roof. Access: van parked at the wide entry gate on the approach road with coconut palms. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

## Oragadam Industrial Shed

### `properties/oragadam-industrial-shed/1-exterior.webp`

- **Status:** Ready (800 × 600 px, smaller than asked)
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Oragadam Industrial Shed: cards and gallery photo 1

```text
Photorealistic photo of Oragadam Industrial Shed, Oragadam industrial corridor near Chennai, India: a tall industrial shed with coral red metal cladding, white steel trusses and a red oxide floor. Exterior and entrance: coral red shed with a very wide shutter entrance and a lawn strip. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

### `properties/oragadam-industrial-shed/2-interior.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Oragadam Industrial Shed: cards and gallery photo 2
- **Reference:** `properties/oragadam-industrial-shed/1-exterior.webp`

```text
Another photo of the same property as the reference, same materials and colours. Photorealistic photo of Oragadam Industrial Shed, Oragadam industrial corridor near Chennai, India: a tall industrial shed with coral red metal cladding, white steel trusses and a red oxide floor. Main interior: tall column-free hall, white steel trusses, red oxide floor, ridge ventilators. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

### `properties/oragadam-industrial-shed/3-interior-2.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Oragadam Industrial Shed: cards and gallery photo 3
- **Reference:** `properties/oragadam-industrial-shed/1-exterior.webp`

```text
Another photo of the same property as the reference, same materials and colours. Photorealistic photo of Oragadam Industrial Shed, Oragadam industrial corridor near Chennai, India: a tall industrial shed with coral red metal cladding, white steel trusses and a red oxide floor. Second interior angle: overhead gantry crane rail and side windows, red oxide floor. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

### `properties/oragadam-industrial-shed/4-facilities.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Oragadam Industrial Shed: cards and gallery photo 4
- **Reference:** `properties/oragadam-industrial-shed/1-exterior.webp`

```text
Another photo of the same property as the reference, same materials and colours. Photorealistic photo of Oragadam Industrial Shed, Oragadam industrial corridor near Chennai, India: a tall industrial shed with coral red metal cladding, white steel trusses and a red oxide floor. Facilities: transformer yard and large water tank behind a mesh fence beside the coral red wall. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

### `properties/oragadam-industrial-shed/5-access.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Oragadam Industrial Shed: cards and gallery photo 5
- **Reference:** `properties/oragadam-industrial-shed/1-exterior.webp`

```text
Another photo of the same property as the reference, same materials and colours. Photorealistic photo of Oragadam Industrial Shed, Oragadam industrial corridor near Chennai, India: a tall industrial shed with coral red metal cladding, white steel trusses and a red oxide floor. Road access: wide concrete internal road with a container truck turning towards the shed. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

## Madhavaram Warehouse Bay

### `properties/madhavaram-warehouse-bay/1-exterior.webp`

- **Status:** Ready (1200 × 900 px)
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Madhavaram Warehouse Bay: cards and gallery photo 1

```text
Photorealistic photo of Madhavaram Warehouse Bay, Madhavaram, north Chennai, India: a long low warehouse with sandstone-coloured walls, deep green shutters and a continuous loading platform. Exterior and entrance: long sandstone-coloured facade with five deep green shutters. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

### `properties/madhavaram-warehouse-bay/2-interior.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Madhavaram Warehouse Bay: cards and gallery photo 2
- **Reference:** `properties/madhavaram-warehouse-bay/1-exterior.webp`

```text
Another photo of the same property as the reference, same materials and colours. Photorealistic photo of Madhavaram Warehouse Bay, Madhavaram, north Chennai, India: a long low warehouse with sandstone-coloured walls, deep green shutters and a continuous loading platform. Main interior: one long bay with sandstone-coloured walls, timber pallets, tube lights and roof vents. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

### `properties/madhavaram-warehouse-bay/3-interior-2.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Madhavaram Warehouse Bay: cards and gallery photo 3
- **Reference:** `properties/madhavaram-warehouse-bay/1-exterior.webp`

```text
Another photo of the same property as the reference, same materials and colours. Photorealistic photo of Madhavaram Warehouse Bay, Madhavaram, north Chennai, India: a long low warehouse with sandstone-coloured walls, deep green shutters and a continuous loading platform. Second interior angle: view from inside looking out through an open deep green shutter. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

### `properties/madhavaram-warehouse-bay/4-facilities.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Madhavaram Warehouse Bay: cards and gallery photo 4
- **Reference:** `properties/madhavaram-warehouse-bay/1-exterior.webp`

```text
Another photo of the same property as the reference, same materials and colours. Photorealistic photo of Madhavaram Warehouse Bay, Madhavaram, north Chennai, India: a long low warehouse with sandstone-coloured walls, deep green shutters and a continuous loading platform. Facilities: fire extinguishers, hose reel and first-aid point on a sandstone-coloured wall. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

### `properties/madhavaram-warehouse-bay/5-access.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Madhavaram Warehouse Bay: cards and gallery photo 5
- **Reference:** `properties/madhavaram-warehouse-bay/1-exterior.webp`

```text
Another photo of the same property as the reference, same materials and colours. Photorealistic photo of Madhavaram Warehouse Bay, Madhavaram, north Chennai, India: a long low warehouse with sandstone-coloured walls, deep green shutters and a continuous loading platform. Loading platform: continuous raised platform with black and yellow edge and a small tempo truck. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

## Perungudi Office

### `properties/perungudi-office/1-exterior.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Perungudi Office: cards and gallery photo 1

```text
Photorealistic photo of Perungudi Office, Perungudi, near OMR, Chennai, India: a fitted office on an upper floor with white walls, oak desks, sage green chairs and light grey carpet. Exterior and entrance: glass and white panel office building entrance with planted palms. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

### `properties/perungudi-office/2-interior.webp`

- **Status:** Ready (800 × 600 px, smaller than asked)
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Perungudi Office: cards and gallery photo 2
- **Reference:** `properties/perungudi-office/1-exterior.webp`

```text
Another photo of the same property as the reference, same materials and colours. Photorealistic photo of Perungudi Office, Perungudi, near OMR, Chennai, India: a fitted office on an upper floor with white walls, oak desks, sage green chairs and light grey carpet. Main interior: open-plan office with oak desks, sage green chairs, large windows. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

### `properties/perungudi-office/3-interior-2.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Perungudi Office: cards and gallery photo 3
- **Reference:** `properties/perungudi-office/1-exterior.webp`

```text
Another photo of the same property as the reference, same materials and colours. Photorealistic photo of Perungudi Office, Perungudi, near OMR, Chennai, India: a fitted office on an upper floor with white walls, oak desks, sage green chairs and light grey carpet. Second interior angle: glass-walled meeting room with an oak table and sage green chairs. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

### `properties/perungudi-office/4-facilities.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Perungudi Office: cards and gallery photo 4
- **Reference:** `properties/perungudi-office/1-exterior.webp`

```text
Another photo of the same property as the reference, same materials and colours. Photorealistic photo of Perungudi Office, Perungudi, near OMR, Chennai, India: a fitted office on an upper floor with white walls, oak desks, sage green chairs and light grey carpet. Facilities: pantry with oak cabinets, white counter and water dispenser. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

### `properties/perungudi-office/5-access.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Perungudi Office: cards and gallery photo 5
- **Reference:** `properties/perungudi-office/1-exterior.webp`

```text
Another photo of the same property as the reference, same materials and colours. Photorealistic photo of Perungudi Office, Perungudi, near OMR, Chennai, India: a fitted office on an upper floor with white walls, oak desks, sage green chairs and light grey carpet. Parking: covered ground floor car park of the same white building with a few cars. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

## OMR Covered Parking

### `properties/omr-covered-parking/1-exterior.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** OMR Covered Parking: cards and gallery photo 1

```text
Photorealistic photo of OMR Covered Parking, Old Mahabalipuram Road, Chennai, India: a covered parking level with white concrete pillars banded in red, a smooth grey floor and yellow bay lines. Exterior and entrance: ramp entrance to a low white concrete parking building with a boom barrier. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

### `properties/omr-covered-parking/2-interior.webp`

- **Status:** Ready (800 × 600 px, smaller than asked)
- **Size:** 1200 × 900 px, WebP
- **Shown on:** OMR Covered Parking: cards and gallery photo 2
- **Reference:** `properties/omr-covered-parking/1-exterior.webp`

```text
Another photo of the same property as the reference, same materials and colours. Photorealistic photo of OMR Covered Parking, Old Mahabalipuram Road, Chennai, India: a covered parking level with white concrete pillars banded in red, a smooth grey floor and yellow bay lines. Main interior: rows of marked bays, white pillars with red bands, Indian hatchbacks. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

### `properties/omr-covered-parking/3-interior-2.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** OMR Covered Parking: cards and gallery photo 3
- **Reference:** `properties/omr-covered-parking/1-exterior.webp`

```text
Another photo of the same property as the reference, same materials and colours. Photorealistic photo of OMR Covered Parking, Old Mahabalipuram Road, Chennai, India: a covered parking level with white concrete pillars banded in red, a smooth grey floor and yellow bay lines. Second interior angle: empty bays towards an open side with greenery. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

### `properties/omr-covered-parking/4-facilities.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** OMR Covered Parking: cards and gallery photo 4
- **Reference:** `properties/omr-covered-parking/1-exterior.webp`

```text
Another photo of the same property as the reference, same materials and colours. Photorealistic photo of OMR Covered Parking, Old Mahabalipuram Road, Chennai, India: a covered parking level with white concrete pillars banded in red, a smooth grey floor and yellow bay lines. Facilities: EV charging point and CCTV dome camera on a white pillar with a red band. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

### `properties/omr-covered-parking/5-access.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** OMR Covered Parking: cards and gallery photo 5
- **Reference:** `properties/omr-covered-parking/1-exterior.webp`

```text
Another photo of the same property as the reference, same materials and colours. Photorealistic photo of OMR Covered Parking, Old Mahabalipuram Road, Chennai, India: a covered parking level with white concrete pillars banded in red, a smooth grey floor and yellow bay lines. Road access: exit lane meeting a broad tree-lined service road. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

## T. Nagar Shop Front

### `properties/t-nagar-shop-front/1-exterior.webp`

- **Status:** Ready (800 × 600 px, smaller than asked)
- **Size:** 1200 × 900 px, WebP
- **Shown on:** T. Nagar Shop Front: cards and gallery photo 1

```text
Photorealistic photo of T. Nagar Shop Front, T. Nagar, Chennai, India: a ground-floor shop in a pale pink building with a white and pink striped awning, a glass front and patterned cement floor tiles. Exterior and entrance: glass shop front with striped awning on a busy shopping street, blank fascia. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

### `properties/t-nagar-shop-front/2-interior.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** T. Nagar Shop Front: cards and gallery photo 2
- **Reference:** `properties/t-nagar-shop-front/1-exterior.webp`

```text
Another photo of the same property as the reference, same materials and colours. Photorealistic photo of T. Nagar Shop Front, T. Nagar, Chennai, India: a ground-floor shop in a pale pink building with a white and pink striped awning, a glass front and patterned cement floor tiles. Main interior: empty narrow shop with white walls and patterned cement tile floor. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

### `properties/t-nagar-shop-front/3-interior-2.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** T. Nagar Shop Front: cards and gallery photo 3
- **Reference:** `properties/t-nagar-shop-front/1-exterior.webp`

```text
Another photo of the same property as the reference, same materials and colours. Photorealistic photo of T. Nagar Shop Front, T. Nagar, Chennai, India: a ground-floor shop in a pale pink building with a white and pink striped awning, a glass front and patterned cement floor tiles. Second interior angle: looking from the back of the shop towards the glass front and street. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

### `properties/t-nagar-shop-front/4-facilities.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** T. Nagar Shop Front: cards and gallery photo 4
- **Reference:** `properties/t-nagar-shop-front/1-exterior.webp`

```text
Another photo of the same property as the reference, same materials and colours. Photorealistic photo of T. Nagar Shop Front, T. Nagar, Chennai, India: a ground-floor shop in a pale pink building with a white and pink striped awning, a glass front and patterned cement floor tiles. Facilities: back room with shelves, wash basin and electrical board, same cement tiles. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

### `properties/t-nagar-shop-front/5-access.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** T. Nagar Shop Front: cards and gallery photo 5
- **Reference:** `properties/t-nagar-shop-front/1-exterior.webp`

```text
Another photo of the same property as the reference, same materials and colours. Photorealistic photo of T. Nagar Shop Front, T. Nagar, Chennai, India: a ground-floor shop in a pale pink building with a white and pink striped awning, a glass front and patterned cement floor tiles. Street access: pavement with parked scooters in front of the pale pink building. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

## Sriperumbudur Logistics Warehouse

### `properties/sriperumbudur-logistics-warehouse/1-exterior.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Sriperumbudur Logistics Warehouse: cards and gallery photo 1

```text
Photorealistic photo of Sriperumbudur Logistics Warehouse, Sriperumbudur logistics park near Chennai, India: a very large modern logistics building with white and charcoal insulated panels, dock levellers and a grey epoxy floor. Exterior and entrance: white and charcoal panel facade with a small office entrance and landscaped edge. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

### `properties/sriperumbudur-logistics-warehouse/2-interior.webp`

- **Status:** Ready (800 × 600 px, smaller than asked)
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Sriperumbudur Logistics Warehouse: cards and gallery photo 2
- **Reference:** `properties/sriperumbudur-logistics-warehouse/1-exterior.webp`

```text
Another photo of the same property as the reference, same materials and colours. Photorealistic photo of Sriperumbudur Logistics Warehouse, Sriperumbudur logistics park near Chennai, India: a very large modern logistics building with white and charcoal insulated panels, dock levellers and a grey epoxy floor. Main interior: tall aisles with blue and orange pallet racks, grey epoxy floor. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

### `properties/sriperumbudur-logistics-warehouse/3-interior-2.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Sriperumbudur Logistics Warehouse: cards and gallery photo 3
- **Reference:** `properties/sriperumbudur-logistics-warehouse/1-exterior.webp`

```text
Another photo of the same property as the reference, same materials and colours. Photorealistic photo of Sriperumbudur Logistics Warehouse, Sriperumbudur logistics park near Chennai, India: a very large modern logistics building with white and charcoal insulated panels, dock levellers and a grey epoxy floor. Second interior angle: open staging area behind the dock doors with a pallet jack. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

### `properties/sriperumbudur-logistics-warehouse/4-facilities.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Sriperumbudur Logistics Warehouse: cards and gallery photo 4
- **Reference:** `properties/sriperumbudur-logistics-warehouse/1-exterior.webp`

```text
Another photo of the same property as the reference, same materials and colours. Photorealistic photo of Sriperumbudur Logistics Warehouse, Sriperumbudur logistics park near Chennai, India: a very large modern logistics building with white and charcoal insulated panels, dock levellers and a grey epoxy floor. Facilities: sprinkler pipework, fire pump room door and LED high-bay lights. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

### `properties/sriperumbudur-logistics-warehouse/5-access.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Sriperumbudur Logistics Warehouse: cards and gallery photo 5
- **Reference:** `properties/sriperumbudur-logistics-warehouse/1-exterior.webp`

```text
Another photo of the same property as the reference, same materials and colours. Photorealistic photo of Sriperumbudur Logistics Warehouse, Sriperumbudur logistics park near Chennai, India: a very large modern logistics building with white and charcoal insulated panels, dock levellers and a grey epoxy floor. Loading entrance: row of six dock doors with two trailers and a wide truck court. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

## Porur Business Office

### `properties/porur-business-office/1-exterior.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Porur Business Office: cards and gallery photo 1

```text
Photorealistic photo of Porur Business Office, Porur, west Chennai, India: a compact office in an exposed brick building with black steel windows, walnut furniture and polished concrete floor. Exterior and entrance: three-storey exposed brick building with black steel windows. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

### `properties/porur-business-office/2-interior.webp`

- **Status:** Ready (800 × 600 px, smaller than asked)
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Porur Business Office: cards and gallery photo 2
- **Reference:** `properties/porur-business-office/1-exterior.webp`

```text
Another photo of the same property as the reference, same materials and colours. Photorealistic photo of Porur Business Office, Porur, west Chennai, India: a compact office in an exposed brick building with black steel windows, walnut furniture and polished concrete floor. Main interior: workspace with walnut desks, black chairs, brick wall and polished concrete floor. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

### `properties/porur-business-office/3-interior-2.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Porur Business Office: cards and gallery photo 3
- **Reference:** `properties/porur-business-office/1-exterior.webp`

```text
Another photo of the same property as the reference, same materials and colours. Photorealistic photo of Porur Business Office, Porur, west Chennai, India: a compact office in an exposed brick building with black steel windows, walnut furniture and polished concrete floor. Second interior angle: reception with walnut counter and a small seating area. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

### `properties/porur-business-office/4-facilities.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Porur Business Office: cards and gallery photo 4
- **Reference:** `properties/porur-business-office/1-exterior.webp`

```text
Another photo of the same property as the reference, same materials and colours. Photorealistic photo of Porur Business Office, Porur, west Chennai, India: a compact office in an exposed brick building with black steel windows, walnut furniture and polished concrete floor. Facilities: server cupboard, UPS and split air conditioners on a brick wall. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

### `properties/porur-business-office/5-access.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Porur Business Office: cards and gallery photo 5
- **Reference:** `properties/porur-business-office/1-exterior.webp`

```text
Another photo of the same property as the reference, same materials and colours. Photorealistic photo of Porur Business Office, Porur, west Chennai, India: a compact office in an exposed brick building with black steel windows, walnut furniture and polished concrete floor. Parking: paved front court with parked two-wheelers and three cars. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

## Poonamallee Storage Hub

### `properties/poonamallee-storage-hub/1-exterior.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Poonamallee Storage Hub: cards and gallery photo 1

```text
Photorealistic photo of Poonamallee Storage Hub, Poonamallee, west Chennai, India: a two-level storage building with pale blue walls, white mesh lockers, white steel stairs and a dark grey floor. Exterior and entrance: pale blue two-level building with a white canopy over the entrance. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

### `properties/poonamallee-storage-hub/2-interior.webp`

- **Status:** Ready (800 × 600 px, smaller than asked)
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Poonamallee Storage Hub: cards and gallery photo 2
- **Reference:** `properties/poonamallee-storage-hub/1-exterior.webp`

```text
Another photo of the same property as the reference, same materials and colours. Photorealistic photo of Poonamallee Storage Hub, Poonamallee, west Chennai, India: a two-level storage building with pale blue walls, white mesh lockers, white steel stairs and a dark grey floor. Main interior: aisle of white mesh storage cages, dark grey floor, bright LED light. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

### `properties/poonamallee-storage-hub/3-interior-2.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Poonamallee Storage Hub: cards and gallery photo 3
- **Reference:** `properties/poonamallee-storage-hub/1-exterior.webp`

```text
Another photo of the same property as the reference, same materials and colours. Photorealistic photo of Poonamallee Storage Hub, Poonamallee, west Chennai, India: a two-level storage building with pale blue walls, white mesh lockers, white steel stairs and a dark grey floor. Second interior angle: upper level with white steel stairs and more mesh cages. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

### `properties/poonamallee-storage-hub/4-facilities.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Poonamallee Storage Hub: cards and gallery photo 4
- **Reference:** `properties/poonamallee-storage-hub/1-exterior.webp`

```text
Another photo of the same property as the reference, same materials and colours. Photorealistic photo of Poonamallee Storage Hub, Poonamallee, west Chennai, India: a two-level storage building with pale blue walls, white mesh lockers, white steel stairs and a dark grey floor. Facilities: goods lift and hand pallet truck against a pale blue wall. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

### `properties/poonamallee-storage-hub/5-access.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Poonamallee Storage Hub: cards and gallery photo 5
- **Reference:** `properties/poonamallee-storage-hub/1-exterior.webp`

```text
Another photo of the same property as the reference, same materials and colours. Photorealistic photo of Poonamallee Storage Hub, Poonamallee, west Chennai, India: a two-level storage building with pale blue walls, white mesh lockers, white steel stairs and a dark grey floor. Loading entrance: ramp under the white canopy with a mini truck. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

## Velachery Commercial Parking

### `properties/velachery-commercial-parking/1-exterior.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Velachery Commercial Parking: cards and gallery photo 1

```text
Photorealistic photo of Velachery Commercial Parking, Velachery, south Chennai, India: an open parking yard with interlocking paver blocks, a teal boundary wall, a solar panel canopy and white bay lines. Exterior and entrance: gate in a teal boundary wall with a small security cabin. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

### `properties/velachery-commercial-parking/2-interior.webp`

- **Status:** Ready (800 × 600 px, smaller than asked)
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Velachery Commercial Parking: cards and gallery photo 2
- **Reference:** `properties/velachery-commercial-parking/1-exterior.webp`

```text
Another photo of the same property as the reference, same materials and colours. Photorealistic photo of Velachery Commercial Parking, Velachery, south Chennai, India: an open parking yard with interlocking paver blocks, a teal boundary wall, a solar panel canopy and white bay lines. Main view: solar panel canopy over rows of marked bays with a few Indian cars. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

### `properties/velachery-commercial-parking/3-interior-2.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Velachery Commercial Parking: cards and gallery photo 3
- **Reference:** `properties/velachery-commercial-parking/1-exterior.webp`

```text
Another photo of the same property as the reference, same materials and colours. Photorealistic photo of Velachery Commercial Parking, Velachery, south Chennai, India: an open parking yard with interlocking paver blocks, a teal boundary wall, a solar panel canopy and white bay lines. Second angle: two-wheeler bays along the teal wall. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

### `properties/velachery-commercial-parking/4-facilities.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Velachery Commercial Parking: cards and gallery photo 4
- **Reference:** `properties/velachery-commercial-parking/1-exterior.webp`

```text
Another photo of the same property as the reference, same materials and colours. Photorealistic photo of Velachery Commercial Parking, Velachery, south Chennai, India: an open parking yard with interlocking paver blocks, a teal boundary wall, a solar panel canopy and white bay lines. Facilities: light poles, CCTV mast and drinking water point by the security cabin. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

### `properties/velachery-commercial-parking/5-access.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Velachery Commercial Parking: cards and gallery photo 5
- **Reference:** `properties/velachery-commercial-parking/1-exterior.webp`

```text
Another photo of the same property as the reference, same materials and colours. Photorealistic photo of Velachery Commercial Parking, Velachery, south Chennai, India: an open parking yard with interlocking paver blocks, a teal boundary wall, a solar panel canopy and white bay lines. Road access: wide entry lane from a main road with shade trees. Natural daylight, realistic materials, professional real estate photography, straight vertical lines, 24mm lens. Not CGI. No text, logos, watermark or people.
```

## Profile photos

### `profiles/priya.webp`

- **Status:** Ready (256 × 256 px, smaller than asked)
- **Size:** 512 × 512 px, WebP
- **Shown on:** Seeker profile photo

```text
Photograph of a fictional South Indian business professional: woman, early 30s, shoulder-length black hair, rust kurta, centred head and shoulders, approachable natural expression, realistic skin texture, smart casual clothing, soft natural studio lighting, plain neutral background, 85mm portrait lens, professional business profile photograph, square 1:1. Fictional person, not a known person. No text.
```

### `profiles/karthik.webp`

- **Status:** Ready (256 × 256 px, smaller than asked)
- **Size:** 512 × 512 px, WebP
- **Shown on:** Seeker profile photo

```text
Photograph of a fictional South Indian business professional: man, late 20s, short beard, light blue shirt, centred head and shoulders, approachable natural expression, realistic skin texture, smart casual clothing, soft natural studio lighting, plain neutral background, 85mm portrait lens, professional business profile photograph, square 1:1. Fictional person, not a known person. No text.
```

### `profiles/divya.webp`

- **Status:** Ready (256 × 256 px, smaller than asked)
- **Size:** 512 × 512 px, WebP
- **Shown on:** Seeker profile photo

```text
Photograph of a fictional South Indian business professional: woman, mid 40s, hair tied back, glasses, green cotton saree, centred head and shoulders, approachable natural expression, realistic skin texture, smart casual clothing, soft natural studio lighting, plain neutral background, 85mm portrait lens, professional business profile photograph, square 1:1. Fictional person, not a known person. No text.
```

### `profiles/imran.webp`

- **Status:** Ready (256 × 256 px, smaller than asked)
- **Size:** 512 × 512 px, WebP
- **Shown on:** Seeker profile photo

```text
Photograph of a fictional South Indian business professional: man, early 50s, grey moustache, white shirt, centred head and shoulders, approachable natural expression, realistic skin texture, smart casual clothing, soft natural studio lighting, plain neutral background, 85mm portrait lens, professional business profile photograph, square 1:1. Fictional person, not a known person. No text.
```

### `profiles/arjun.webp`

- **Status:** Ready (256 × 256 px, smaller than asked)
- **Size:** 512 × 512 px, WebP
- **Shown on:** Partner profile photo

```text
Photograph of a fictional South Indian business professional: man, mid 30s, wavy hair, trimmed beard, navy shirt, centred head and shoulders, approachable natural expression, realistic skin texture, smart casual clothing, soft natural studio lighting, plain neutral background, 85mm portrait lens, professional business profile photograph, square 1:1. Fictional person, not a known person. No text.
```

### `profiles/meena.webp`

- **Status:** NOT GENERATED
- **Size:** 512 × 512 px, WebP
- **Shown on:** Partner profile photo

```text
Photograph of a fictional South Indian business professional: woman, early 50s, grey-streaked hair in a bun, maroon saree, centred head and shoulders, approachable natural expression, realistic skin texture, smart casual clothing, soft natural studio lighting, plain neutral background, 85mm portrait lens, professional business profile photograph, square 1:1. Fictional person, not a known person. No text.
```

### `profiles/suresh.webp`

- **Status:** Ready (256 × 256 px, smaller than asked)
- **Size:** 512 × 512 px, WebP
- **Shown on:** Partner profile photo

```text
Photograph of a fictional South Indian business professional: man, mid 50s, bald, clean shaven, beige shirt, centred head and shoulders, approachable natural expression, realistic skin texture, smart casual clothing, soft natural studio lighting, plain neutral background, 85mm portrait lens, professional business profile photograph, square 1:1. Fictional person, not a known person. No text.
```

### `profiles/latha.webp`

- **Status:** NOT GENERATED
- **Size:** 512 × 512 px, WebP
- **Shown on:** Partner profile photo

```text
Photograph of a fictional South Indian business professional: woman, late 30s, curly hair, mustard blouse, centred head and shoulders, approachable natural expression, realistic skin texture, smart casual clothing, soft natural studio lighting, plain neutral background, 85mm portrait lens, professional business profile photograph, square 1:1. Fictional person, not a known person. No text.
```

### `profiles/nandhini.webp`

- **Status:** NOT GENERATED
- **Size:** 512 × 512 px, WebP
- **Shown on:** Administrator profile photo

```text
Photograph of a fictional South Indian business professional: woman, late 20s, straight long hair, grey blazer, centred head and shoulders, approachable natural expression, realistic skin texture, smart casual clothing, soft natural studio lighting, plain neutral background, 85mm portrait lens, professional business profile photograph, square 1:1. Fictional person, not a known person. No text.
```

### `profiles/vikram.webp`

- **Status:** NOT GENERATED
- **Size:** 512 × 512 px, WebP
- **Shown on:** Administrator profile photo

```text
Photograph of a fictional South Indian business professional: man, early 40s, side-parted hair, glasses, charcoal polo, centred head and shoulders, approachable natural expression, realistic skin texture, smart casual clothing, soft natural studio lighting, plain neutral background, 85mm portrait lens, professional business profile photograph, square 1:1. Fictional person, not a known person. No text.
```

## Marketing photos

### `marketing/owner-listing.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Landing page

```text
A middle-aged Indian property owner sitting at a simple desk inside his warehouse, listing the space on a laptop, screen facing away from the camera. Photorealistic, natural expressions, natural daylight, realistic Indian business environment, professional photography, landscape 4:3. No readable text, no logos, no watermark.
```

### `marketing/inspecting-space.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Landing page

```text
An Indian business owner walking through an empty commercial space with daylight from tall windows, looking up at the ceiling and holding a notebook. Photorealistic, natural expressions, natural daylight, realistic Indian business environment, professional photography, landscape 4:3. No readable text, no logos, no watermark.
```

### `marketing/agreement.webp`

- **Status:** NOT GENERATED
- **Size:** 1200 × 900 px, WebP
- **Shown on:** Landing page

```text
Two Indian professionals, a woman and a man, discussing a property agreement on paper at a table in a bright Chennai office. Photorealistic, natural expressions, natural daylight, realistic Indian business environment, professional photography, landscape 4:3. No readable text, no logos, no watermark.
```

## Illustrations

All drawn as SVG in the Spacely colours, with a transparent background. The drawing code is in `tools/illustrations.mjs`, so they need no prompt.

| File | Status | Shown on | Picture |
|---|---|---|---|
| `illustrations/auth-login.svg` | Ready | Log in to continue window, for guests | Person using a commercial property platform on a laptop |
| `illustrations/auth-signup.svg` | Ready | Create account page | Person creating a new account |
| `illustrations/auth-otp.svg` | Ready | Code verification pages | Phone with a secure code |
| `illustrations/auth-reset.svg` | Ready | Forgot password and new password pages | Secure lock and account recovery |
| `illustrations/role-seeker.svg` | Ready | Spacely login, and role choice | Person searching for spaces on a map. Reused from the Spacely app |
| `illustrations/role-partner.svg` | Ready | Spacely Partner login, role choice, For partners and the landing page | Two people shaking hands in front of a warehouse. Reused from the Spacely Partner app |
| `illustrations/no-saved.svg` | Ready | Saved spaces, empty | No saved spaces |
| `illustrations/no-results.svg` | Ready | Explore, help search and admin lists, nothing found | No search results |
| `illustrations/no-enquiries.svg` | Ready | Enquiries, empty | No enquiries |
| `illustrations/no-visits.svg` | Ready | Visits, empty | No visits |
| `illustrations/no-messages.svg` | Ready | Messages, empty | No messages |
| `illustrations/no-notifications.svg` | Ready | Notifications, empty | No notifications |
| `illustrations/no-listings.svg` | Ready | My listings, empty | No listings |
| `illustrations/no-promotions.svg` | Ready | Promotions, empty | No boosts |
| `illustrations/no-payments.svg` | Ready | Payment history, empty | No payments |
| `illustrations/offline.svg` | Ready | No internet connection | No connection |
| `illustrations/done-account.svg` | Ready | Account created and password changed | Account created |
| `illustrations/done-enquiry.svg` | Ready | Enquiry sent and ticket sent | Enquiry sent |
| `illustrations/done-visit.svg` | Ready | Visit requested | Visit booked |
| `illustrations/done-listing.svg` | Ready | Listing sent for review | Listing sent |
| `illustrations/done-payment.svg` | Ready | Payment successful | Payment successful |
| `illustrations/done-failed.svg` | Ready | Payment failed | Payment failed |

## Extra files, not part of the 102

- `illustrations/denied.svg`: page without permission in the administrator area.
- `marketing/loading-dock.webp`: stand-in on the landing page.
- One photo each for `avadi-industrial-shed`, `padi-storage-unit` and `madhavaram-truck-parking`, three more sample listings.
- `brand/logo.svg` and the Google, Facebook and X logos.
