# Design references

Internal notes for the PR 10 redesign. Not a public page.

## Where it landed

The site has no photographs yet and must look finished without them. An earlier
version left labeled photo slots and it looked empty, so there are none now.
Color, type and one working thing do the job instead:

- **Color**: the logo's sky blue (#0EA5E9) as large flat areas with ink text on
  it (6.7:1), white pages, one ink block. #0272AC is the same hue deepened for
  links on white.
- **Type**: Archivo, narrowed and heavy, at very large sizes. Instrument Sans
  for everything else.
- **The flight test** (`components/site/FlightTest.tsx`): the one drawing and the
  one animation on the site. Visitors move the nose weight and throw a glider.
  The path is computed from lift, drag and gravity, so a light nose really does
  stall and a heavy one really does dive. It is the thing the kit teaches.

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
| PR 8 (our earlier redesign) | Color taken from the logo, stats in one row | Palette, homepage numbers | Rake pattern, giant logo, its SQL migration |

Patagonia and NASA were viewed too, but what they do depends on photographs.
Awwwards loaded without thumbnails, Mobbin needed a login and Refero was nearly
black, so nothing came from them.

## Rules for changes

- Homepage: six blocks at most. No small label above headlines.
- White, ink, sky. One ink block. 4px corners.
- No second illustration and no second animation.
- No stock or generated pictures of children. When real photos arrive, give them
  a section of their own instead of laying type over them.
