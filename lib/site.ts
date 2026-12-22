/**
 * Facts and links the public site repeats. One place to edit them.
 */
export const SITE_URL = 'https://aeroserveprogram.com'
export const SITE_NAME = 'AeroServe Youth Program'

/** Public Google Form that receives every contact, join and partner message. */
export const CONTACT_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdw8P4HEc9xItM8cD1UwScLFz_bihSeLWqKRn0y0Eh2DnjC_w/viewform'

/**
 * Not in the database: these two were always set by hand on the homepage.
 * Update them here when they change.
 */
export const ACTIVE_MEMBERS = { value: 40, suffix: '+' }
export const NONPROFITS_PARTNERED = 0

export const PUBLIC_NAV = [
  { href: '/projects', label: 'Projects' },
  { href: '/curriculum', label: 'Curriculum' },
  { href: '/rocketry', label: 'Rocketry' },
  { href: '/#mission', label: 'How it works' },
  { href: '/contact', label: 'Contact' },
] as const
