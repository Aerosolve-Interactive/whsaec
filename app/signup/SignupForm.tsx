'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { Notice } from '@/components/portal/ui'
import { GoogleButton, OrRule, PasswordField, TextField } from '@/components/auth/fields'

export default function SignupForm() {
  const router = useRouter()
  const supabase = createClient()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName } }
    })
    if (error) {
      setError(error.message)
      setLoading(false)
    } else {
      router.push('/portal/dashboard')
    }
  }

  async function handleGoogle() {
    setError('')
    setLoading(true)
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/auth/callback?next=/portal/dashboard`,
      },
    })
    // On success the browser navigates to Google, so this only runs on failure.
    if (error) {
      setError(error.message)
      setLoading(false)
    }
  }

  return (
    <>
      <h1 className="title-lg">Create account</h1>
      <p className="mb-8 mt-3 text-ink-soft">For AeroServe members. Use your real name so your hours are credited to you.</p>

      <GoogleButton onClick={handleGoogle} />
      <OrRule />

      <form onSubmit={handleSignup} className="space-y-5">
        <TextField
          label="Full name"
          type="text"
          autoComplete="name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
          placeholder="Your name"
        />
        <TextField
          label="Email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          placeholder="you@email.com"
        />
        <PasswordField
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={6}
          placeholder="At least 6 characters"
        />

        {error && <Notice kind="error">{error}</Notice>}

        <button type="submit" disabled={loading} aria-busy={loading} className="btn btn-ink w-full">
          {loading ? 'Creating account...' : 'Create account'}
        </button>
      </form>

      <p className="mt-8 text-ink-soft">
        Already have an account?{' '}
        <Link href="/login" className="tlink inline-block py-2 text-ink">Sign in</Link>
      </p>
    </>
  )
}
