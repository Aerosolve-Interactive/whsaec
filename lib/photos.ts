import type { StaticImageData } from 'next/image'
import lightWood from '@/public/photos/placeholder/light-wood.jpg'
import strandBoard from '@/public/photos/placeholder/strand-board.jpg'
import workbench from '@/public/photos/placeholder/workbench.jpg'

/**
 * Every photograph on the public site, in one list.
 *
 * REPLACE: all eight are stand-ins. They are CC0 photographs of bare wood from
 * Poly Haven, not AeroServe photos. Credits are in public/photos/README.md.
 *
 * To swap one in: save the photo in public/photos, import it above, set it as
 * `src`, write `alt` for what is really in it, delete `needs`, and adjust
 * `focus` until faces, hands and the glider stay in frame at both sizes.
 */
export interface Photo {
  src: StaticImageData
  /** Empty while the picture is only a stand-in. */
  alt: string
  /** CSS object-position. Phones crop much tighter, so they get their own. */
  focus: { phone: string; desktop: string }
  /** Present only while the real photo is missing. */
  needs?: { number: number; shot: string; frame: string }
}

const middle = { phone: '50% 50%', desktop: '50% 50%' }

export const photos = {
  hero: {
    src: workbench, // REPLACE
    alt: '',
    focus: middle,
    needs: { number: 1, shot: 'Kid or student letting go of a glider outdoors', frame: 'Landscape 3:2' },
  },
  kit: {
    src: lightWood, // REPLACE
    alt: '',
    focus: middle,
    needs: { number: 2, shot: 'Every part of one kit laid flat on a table', frame: 'Portrait 4:5' },
  },
  assembly: {
    src: strandBoard, // REPLACE
    alt: '',
    focus: middle,
    needs: { number: 3, shot: 'Hands fitting the fin on a glider', frame: 'Portrait 4:5' },
  },
  flight: {
    src: workbench, // REPLACE
    alt: '',
    focus: middle,
    needs: { number: 4, shot: 'Glider in the air with the thrower behind it', frame: 'Portrait 4:5' },
  },
  handoff: {
    src: lightWood, // REPLACE
    alt: '',
    focus: middle,
    needs: { number: 5, shot: 'A member handing a kit to a kid', frame: 'Landscape 3:2' },
  },
  build: {
    src: strandBoard, // REPLACE
    alt: '',
    focus: middle,
    needs: { number: 6, shot: 'Members working around one table', frame: 'Landscape 3:2' },
  },
  materials: {
    src: strandBoard, // REPLACE
    alt: '',
    focus: middle,
    needs: { number: 7, shot: 'Balsa, foam board, glue and weights from above', frame: 'Landscape 3:2' },
  },
  group: {
    src: workbench, // REPLACE
    alt: '',
    focus: middle,
    needs: { number: 8, shot: 'The whole team holding what they built', frame: 'Landscape 3:2' },
  },
} satisfies Record<string, Photo>

export type PhotoName = keyof typeof photos
