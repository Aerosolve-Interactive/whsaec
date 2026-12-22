import { createClient } from '@/lib/supabase/server'

export interface PublicProject {
  id: string
  title: string
  description: string | null
  status: string
  partner: string | null
}

/** Placeholder partner text that should never reach the public site. */
const PLACEHOLDER = /^(tbd|tba|n\/?a|none|-+)?$/i

/** What the site shows when the project list can't be read. */
const FALLBACK: PublicProject = {
  id: 'glider',
  title: 'Glider Build & Donate',
  description: 'Members design, build, and donate handcrafted gliders to kids in the community.',
  status: 'active',
  partner: null,
}

/**
 * Projects as managed in /admin/projects, newest first. Adding a project there
 * or changing its status updates the public pages with no code change.
 */
export async function getPublicProjects(): Promise<PublicProject[]> {
  try {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('projects')
      .select('id, title, description, status, nonprofit_partner')
      .order('created_at', { ascending: false })
    if (error || !data?.length) return [FALLBACK]
    return data.map((p) => {
      const partner = (p.nonprofit_partner ?? '').trim()
      return {
        id: p.id,
        title: p.title,
        description: p.description,
        status: p.status,
        partner: PLACEHOLDER.test(partner) ? null : partner,
      }
    })
  } catch {
    return [FALLBACK]
  }
}

export const isGlider = (p: PublicProject) => /glider/i.test(p.title)

const STATUS: Record<string, string> = {
  active: 'In progress',
  upcoming: 'Coming up',
  completed: 'Finished',
}

export const projectStatus = (status: string) => STATUS[status] ?? status
