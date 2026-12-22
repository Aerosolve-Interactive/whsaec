import type { Metadata } from 'next'
import AuthShell from '@/components/auth/AuthShell'
import { pageMeta } from '@/lib/meta'
import SignupForm from './SignupForm'

export const metadata: Metadata = pageMeta({
  title: 'Create Account',
  path: '/signup',
  description: 'Create an AeroServe member account to log volunteer hours and join project teams.',
})

export default function SignupPage() {
  return (
    <AuthShell line="Your first glider is waiting.">
      <SignupForm />
    </AuthShell>
  )
}
