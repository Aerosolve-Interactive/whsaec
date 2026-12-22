import type { Metadata } from 'next'
import AuthShell from '@/components/auth/AuthShell'
import { pageMeta } from '@/lib/meta'
import LoginForm from './LoginForm'

export const metadata: Metadata = pageMeta({
  title: 'Member Login',
  path: '/login',
  description: 'Sign in to the AeroServe member portal to clock in, log volunteer hours, and see your projects.',
})

export default function LoginPage() {
  return (
    <AuthShell line="Log your hours.">
      <LoginForm />
    </AuthShell>
  )
}
