import { createClient } from '@/lib/supabase/server'

export interface ImpactStats {
  /** null means "could not be read", which is not the same as zero. */
  verifiedHours: number | null
  projects: number | null
}

/**
 * Live numbers for the homepage.
 *
 * They come from a SECURITY DEFINER function rather than from volunteer_hours
 * directly. That table is not readable by anonymous visitors -- and shouldn't
 * be, since its rows carry member ids and descriptions -- so a direct query
 * reads as 0 for every logged-out visitor. The function returns only the
 * aggregates.
 *
 * Anything that cannot be read comes back as null so the page can say so
 * instead of publishing a 0 that isn't true.
 */
export async function getImpactStats(): Promise<ImpactStats> {
  try {
    const supabase = await createClient()

    const { data: impact, error } = await supabase
      .rpc('public_impact_stats')
      .single<{ verified_hours: number; project_count: number }>()

    if (!error && impact) {
      return {
        verifiedHours: Number(impact.verified_hours) || 0,
        projects: Number(impact.project_count) || 0,
      }
    }

    // Until the migration is applied: projects are publicly readable. Hours
    // are not, and row level security reports that as an empty list.
    const [hoursRes, projectsRes] = await Promise.all([
      supabase.from('volunteer_hours').select('hours').eq('verified', true),
      supabase.from('projects').select('id'),
    ])
    const hours = hoursRes.data ?? []
    return {
      verifiedHours: hours.length ? hours.reduce((sum, h) => sum + Number(h.hours), 0) : null,
      projects: projectsRes.error ? null : (projectsRes.data?.length ?? null),
    }
  } catch {
    return { verifiedHours: null, projects: null }
  }
}
