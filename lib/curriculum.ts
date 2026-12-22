// No calendar years here, and no months on the founding stage: the repo has two
// conflicting start dates (March 2025 and May 2026) that need confirming first.
export const stages = [
  {
    season: 'The start',
    months: null,
    title: 'Founding quarter',
    units: [
      {
        name: 'Getting started',
        description:
          'First meetings, first members, first builds. No formal lessons yet, just everyone working toward the first glider donation.',
        topics: [
          'Club structure and roles',
          'First glider build',
          'End of year build session (7 to 10 hrs)',
        ],
        time: '8 meetings + 1 build session',
      },
    ],
  },
  {
    season: 'Summer',
    months: 'Jun to Aug',
    title: 'Summer build',
    units: [
      {
        name: 'Experiment and plan',
        description:
          'Optional sessions for core members. Time to try new build ideas, plan the fall, and look for nonprofit partners.',
        topics: [
          'Rubber band powered planes',
          'Model rocket intro',
          'Planning the fall curriculum',
          'Nonprofit outreach research',
        ],
        time: 'Optional, up to 10 hrs',
      },
    ],
  },
  {
    season: 'Fall',
    months: 'Aug to Dec',
    title: 'Engineering and leadership',
    units: [
      {
        name: 'Unit 1: Engineering foundations',
        description:
          'Technical knowledge from the ground up. Everything we build gets better when we understand why it works.',
        topics: [
          'How lift and drag work',
          'Basic aerodynamics',
          'Reading technical diagrams',
          'Engineering design process',
          'OpenRocket simulations',
        ],
        time: 'Aug to Oct',
      },
      {
        name: 'Unit 2: Community and leadership',
        description:
          'Engineering is only half the mission. This unit covers how to turn a build into a service project that helps people.',
        topics: [
          'How nonprofits work',
          'Planning a service project',
          'Communication and outreach',
          'Two fall build sessions (7 to 10 hrs each)',
        ],
        time: 'Oct to Dec',
      },
    ],
  },
  {
    season: 'Spring',
    months: 'Jan to May',
    title: 'Advanced builds and execution',
    units: [
      {
        name: 'Unit 3: Advanced builds',
        description: 'Members push past basic gliders and take on harder engineering problems.',
        topics: [
          'Advanced glider designs',
          'Intro to model rocketry',
          'Basic structural engineering',
          'Two spring build sessions (7 to 10 hrs each)',
        ],
        time: 'Jan to Mar',
      },
      {
        name: 'Unit 4: Club roles and growth',
        description:
          'Members take on more responsibility. Strong contributors move into officer and leadership positions as the year wraps up.',
        topics: [
          'Officer roles and responsibilities',
          'Running a build session',
          'Mentoring newer members',
          'End of year reflection and planning',
        ],
        time: 'Mar to May',
      },
    ],
  },
]

/**
 * The part of the plan that covers today, so the homepage follows the school
 * year by itself. Where two units share a month, the later one wins.
 */
export function currentUnit(now = new Date()) {
  const month = Number(
    new Intl.DateTimeFormat('en-US', { month: 'numeric', timeZone: 'America/Chicago' }).format(now),
  )
  const [, summer, fall, spring] = stages
  if (month >= 8) return { stage: fall, unit: fall.units[month >= 10 ? 1 : 0] }
  if (month >= 6) return { stage: summer, unit: summer.units[0] }
  return { stage: spring, unit: spring.units[month >= 3 ? 1 : 0] }
}
