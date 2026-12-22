// No calendar years here, and no months on the founding stage: the repo has two
// conflicting start dates (March 2025 and May 2026) that need confirming first.
export const stages = [
  {
    id: 'start',
    season: 'The start',
    months: null,
    title: 'Founding quarter',
    units: [
      {
        name: 'Getting started',
        description:
          'First meetings, first members, first builds, all aimed at the first glider donation.',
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
    id: 'summer',
    season: 'Summer',
    months: 'Jun to Aug',
    title: 'Summer build',
    units: [
      {
        name: 'Experiment and plan',
        description:
          'Optional sessions for trying new builds and planning the fall.',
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
    id: 'fall',
    season: 'Fall',
    months: 'Aug to Dec',
    title: 'Engineering and leadership',
    units: [
      {
        name: 'Unit 1: Engineering foundations',
        description:
          'Why things fly, and how to plan something before building it.',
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
          'How to turn a build into something another group can use.',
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
    id: 'spring',
    season: 'Spring',
    months: 'Jan to May',
    title: 'Advanced builds and execution',
    units: [
      {
        name: 'Unit 3: Advanced builds',
        description: 'Harder gliders, first rockets, and how structures hold a load.',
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
          'Experienced members run sessions and move into officer roles.',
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
