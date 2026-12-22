'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { Notice } from '@/components/portal/ui'
import { GoogleButton, OrRule, PasswordField, TextField } from '@/components/auth/fields'

export default function LoginForm() {
  const router = useRouter()
  const supabase = createClient()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  // Surface anything /auth/callback bounced back here, then clean the URL so a
  // refresh doesn't keep showing a stale error. Read from window rather than
  // useSearchParams so this page can stay statically rendered without a
  // Suspense boundary.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const callbackError = params.get('error')
    if (callbackError) {
      setError(callbackError)
      window.history.replaceState({}, '', '/login')
    }
  }, [])

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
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
      <h1 className="title-lg">Member login</h1>
      <p className="mb-8 mt-3 text-ink-soft">Sign in to clock in, log hours, and see your projects.</p>

      <GoogleButton onClick={handleGoogle} />
      <OrRule />

      <form onSubmit={handleLogin} className="space-y-5">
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
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          placeholder="Your password"
        />

        {error && (
          <Notice kind="error">
            {error}
            {error === 'Invalid login credentials' && (
              <span className="block font-normal">
                Check both fields. If you signed up with Google, use the Google button above.
              </span>
            )}
          </Notice>
        )}

        <button type="submit" disabled={loading} aria-busy={loading} className="btn btn-ink w-full">
          {loading ? 'Signing in...' : 'Sign in'}
        </button>
      </form>

      <p className="mt-8 text-ink-soft">
        No account yet?{' '}
        <Link href="/signup" className="tlink inline-block py-2 text-ink">Sign up</Link>
      </p>
    </>
  )
}
