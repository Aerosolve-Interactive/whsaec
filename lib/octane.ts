/**
 * Octane Rocketry, the first-year ARC team AeroServe supports. Everything the
 * /rocketry page needs to have updated lives here.
 */
export const OCTANE = {
  instagram: { handle: '@octanerocketry', url: 'https://www.instagram.com/octanerocketry/' },

  /**
   * The team's own donation form. Do not point this at DONATE_URL: that form
   * tells donors every dollar pays for STEM kits. While this is null the
   * donate button opens the contact page with instructions instead.
   */
  donateUrl: null as string | null,
}

/** 2027 season facts, from the handbook and FAQ at rocketrychallenge.org. Check them each season. */
export const ARC = {
  season: 2027,
  url: 'https://www.rocketrychallenge.org/',
  rulesUrl: 'https://www.rocketrychallenge.org/wp-content/uploads/ARC2027_Handbook.pdf',
  targets: [
    {
      figure: '800',
      unit: 'feet',
      body: 'How high we aim in qualifying. Every foot over or under adds a point, and the lowest score wins.',
    },
    {
      figure: '37 to 40',
      unit: 'seconds',
      body: 'How long the flight should last, from liftoff to landing. Every second outside that adds four points.',
    },
    {
      figure: '2',
      unit: 'raw eggs',
      body: 'They ride inside the rocket. If either one cracks, the flight does not count.',
    },
    {
      figure: '650',
      unit: 'grams',
      body: 'The most the rocket can weigh at liftoff, with the eggs and motor inside. That is about 1.4 pounds.',
    },
  ],
  dates: [
    { when: 'April 4', what: 'Last day to fly our qualifying flights and send in the scores' },
    { when: 'By April 13', what: 'ARC names the 100 teams going to the finals' },
    { when: 'May 15', what: 'National Finals in The Plains, Virginia' },
  ],
}
