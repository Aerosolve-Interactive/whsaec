# Design references

Internal notes for the PR 10 redesign. Not a public page. Viewed on
2026-12-22 at 1440 x 900 in the desktop app's browser. Homepages were running
holiday campaigns, so what is described here is what was on screen that day.

## Steal sheet

| Reference | What was on screen | Pattern taken | Where it lives here | Not copied |
| --- | --- | --- | --- | --- |
| [patagonia.com/stories](https://www.patagonia.com/stories/) | People running on a dirt road fill the width under a plain white header. The photo carries the page, with only a wordmark on it. The homepage was a gift guide: product flat lay beside a blue panel. | A real photo owns the first screen. The header is plain and separate from it. Flat lay of the actual goods. | Hero, kit photo (shot 2) | Black promo bar, pill buttons, two-row shop menu |
| [charitywater.org](https://www.charitywater.org/) | One woman carrying water across a wide landscape, one short line, two sentences. Further down, a dark block: photo on one side, one statement on the other. A single solid Give button in the header. | One photograph, one statement, one button. Photo beside dark text block. | Homepage donate block, top of /donate, solid Donate button in header | Yellow banner, letterspaced serif, the 100% badge (we have no such verified claim) |
| [nike.com](https://www.nike.com/) | Heavy condensed capitals, two short lines, bottom left over a full-width photo. One sentence and one small button below. | Type scale and position of the hero. Two short lines, bottom left. | Hero headline, all public page titles | Promo ticker, product grid, slogan wordplay |
| [apple.com/airpods-pro](https://www.apple.com/airpods-pro/) | One product, nothing else, name and claim at bottom left. The scrolling section further down did not finish drawing in the browser pane, so the sticky pattern is from general knowledge of Apple pages, not from a screenshot. | One idea per screen. Picture stays, words move. | Glider kit story on the homepage | Performance claims, floating buy bar, scroll-scrubbed video |
| [airbnb.com](https://www.airbnb.com/) and [/host/homes](https://www.airbnb.com/host/homes) | Rows of real photos with two short lines under each. The host page lists three plain reasons with one sentence apiece. | Three plain choices: who, one sentence, one link. | Join and partner section, "Who are you?" on /contact | Icons above each column, rounded cards, search bar |
| [teenage.engineering](https://teenage.engineering/products) | One product on black. The TP-7 page lays accessories out in a strict grid split by single hairlines. | Hairline index: name, what it is, status. Facts as label and value. | /projects table and kit facts, /curriculum index | Pictogram menu, black page, tiny lowercase type |
| [linear.app](https://linear.app/) and [raycast.com](https://www.raycast.com/) | Quiet type, one bright button, thin dividers, small status labels in the product view. The Raycast hero was still fading in when captured. | Calm density: small titles, thin rules, one primary action per screen. | Login, dashboard, hours, admin only | Dark theme, glow, centered marketing hero |
| [nasa.gov](https://www.nasa.gov/) | A real mission photo, a plain statement over it, and a factual sentence. Image of the Day did not load its pictures. | Text states facts about the picture. | Rule for captions and alt text once real photos arrive | Search in header, red button, carousel |
| [siteinspire.com](https://www.siteinspire.com/) | The first two entries: a full-frame interior photo with tiny text, and an almost empty white index page. | Confidence to leave space empty | Spacing on every public page | Any single site from the gallery |
| [awwwards.com](https://www.awwwards.com/websites/) | Only the filters and site names loaded. No thumbnails. | Nothing | None | Everything |
| Mobbin, Refero | Mobbin redirected to its sign-in page. Refero showed only a partly drawn, nearly black page. | Nothing | None | Everything |
| PR 8 (our earlier redesign) | Color taken from the logo file: navy and sky, with #0284C7 as the working blue. Stats in a hairline row. | Accent derived from the logo. Hairline stats row. | `--color-sky`, homepage numbers | Rake pattern, blue bloom, giant logo in the hero, donate button sheen, its SQL migration |

## The accent

The brief asked for about #0284C7. White text on that is 4.1:1 and the color on
bone is 3.6:1, both under the 4.5:1 accessibility minimum. #0272AC is the same
blue one step deeper: 5.2:1 and 4.6:1.

## Tells found in the previous version of this PR

1. Line-drawn rockets, planes and gliders where photographs belong.
2. Blueprint grids, dotted flight paths, dimension ticks and "Fig. 01" labels.
3. Navy, paper and tan bands taking turns, each with a different layout trick.
4. Rounded cards in uneven grids.
5. Space Grotesk, Inter and a monospaced font together.
6. Orange, sky and tan all competing as accents.
7. Slogans: "Ready to launch", "Pick your way in", "Your gift turns into parts", "Happening now".
8. A build menu (rockets, trusses, rubber band planes) that read as things we had done.
9. Nine homepage sections, three of them asking for the same thing.

## Hero directions

Built as real pages and compared at 1440 x 900 and 390 x 844. Scored 1 to 5.

| | A. Full photo, type on it | B. Type first, photo below | C. Kit and facts |
| --- | --- | --- | --- |
| Photo does the work (Patagonia, charity: water) | 5 | 3 | 4 |
| Short, loud, specific (Nike) | 5 | 5 | 3 |
| One idea, one action | 5 | 4 | 3 |
| Works on a phone | 5 | 3 | 3 |
| Could only be AeroServe | 4 | 4 | 4 |
| **Total** | **24** | **19** | **17** |

A won. It is the only one where a real photo of a kid throwing a glider would be
the first and largest thing on the screen, on a phone as well as a laptop. B
pushed the photo half off the first screen. C read like a shop page for
something we do not sell, and its facts already have a better home on /projects.
Its cost is that it depends most on having a good photo. B and C were deleted.

## Rules for changes

- Homepage: six blocks at most. No small label above headlines.
- Bone, ink, one blue. One dark block. 4px corners.
- Archivo for headlines, Instrument Sans for everything else. No third font.
- The kit photos that change on scroll are the only animation.
- No reference, no pattern.
