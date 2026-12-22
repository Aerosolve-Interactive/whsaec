import type { Metadata } from 'next'
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import PortalNav from './PortalNav'

export const metadata: Metadata = {
  title: 'Member Portal',
  robots: { index: false, follow: false },
}

export default async function PortalLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name, role')
    .eq('id', user.id)
    .single()

  return (
    <div className="min-h-dvh bg-app">
      <PortalNav
        fullName={profile?.full_name ?? 'Member'}
        role={profile?.role ?? 'member'}
      />
      <main id="main" className="wrap wrap-app py-7 md:py-10">
        {children}
      </main>
    </div>
  )
}
