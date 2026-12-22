# Design references

Internal notes for the PR 10 redesign. Not a public page.

## Where it landed

The site has no photographs yet and must look finished without them. An earlier
version left labeled photo slots and it looked empty, so there are none now.
Color and type do the job instead:

- **Color**: the logo's sky blue (#0EA5E9) as large flat areas with ink text on
  it (6.7:1), white pages, one ink block. #0272AC is the same hue deepened for
  links on white.
- **Type**: Archivo, narrowed and heavy, at very large sizes. Instrument Sans
  for everything else.
- **No game, no illustration**: a glider that visitors could throw was tried in
  the homepage opening and dropped as tacky. The opening is type and color only,
  centered: two lines of headline, one sentence, two actions. A left-aligned
  four-line version was tried and its spacing looked off.
- **Member and admin screens** share every part (`components/portal/ui.tsx`):
  white panels on a pale gray page. The member side has a white top bar and
  leads with a sky block. The admin side has an ink top bar and leads with an
  ink block, so staff can tell at a glance which one they are in.

## References viewed on 2026-12-22 at 1440 x 900

| Reference | Pattern taken | Where it lives here | Not copied |
| --- | --- | --- | --- |
| [nike.com](https://www.nike.com/) | Heavy condensed capitals, two short lines, very few words | Every public headline | Promo ticker, product grid |
| [charitywater.org](https://www.charitywater.org/) | One statement, one button. A single solid Give button in the header. | Donate block, /donate | Letterspaced serif, the 100% claim |
| [apple.com/airpods-pro](https://www.apple.com/airpods-pro/) | One idea per screen | Homepage sections | Scroll-driven video |
| [airbnb.com/host/homes](https://www.airbnb.com/host/homes) | Three plain choices: who, one sentence, one link | Join rows, "Who are you?" on /contact | Icons, rounded cards |
| [teenage.engineering](https://teenage.engineering/products) | Ruled index: name, what it is, status | /projects, /curriculum | Pictograms, black page |
| [linear.app](https://linear.app/), [raycast.com](https://www.raycast.com/) | Quiet type, thin dividers, one main action | Member and admin screens | Dark theme, glow |
| [siteinspire.com](https://www.siteinspire.com/) | Confidence to leave space empty | Spacing | Any single site |
| [gumroad.com](https://gumroad.com/) | Centered stack on a flat color: headline, one sentence, two actions side by side | Homepage opening | Floating coins |
| PR 8 (our earlier redesign) | Color taken from the logo, stats in one row | Palette, homepage numbers | Rake pattern, giant logo, its SQL migration |

Patagonia and NASA were viewed too, but what they do depends on photographs.
Awwwards loaded without thumbnails, Mobbin needed a login and Refero was nearly
black, so nothing came from them.

## /rocketry

A page for Octane Rocketry, the ARC team we support. The team speaks as "we".
It opens on the ink block instead of sky so it reads as the team's own page.
Facts, dates and links are in `lib/octane.ts` and need a check every season.
Its donate button must not use our Zeffy form, which promises every dollar pays
for STEM kits.

## Rules for changes

- Homepage: six blocks at most. No small label above headlines.
- White, ink, sky. One ink block per public page. 4px corners.
- No illustrations, no games, no animation beyond hover and loading states.
- No stock or generated pictures of children. When real photos arrive, give them
  a section of their own instead of laying type over them.
