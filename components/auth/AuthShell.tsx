import type { ReactNode } from 'react'
import Link from 'next/link'
import { Wordmark } from '@/components/site/Brand'

/** Sign in and sign up: one column, nothing else competing with the form. */
export default function AuthShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="wrap flex h-16 items-center justify-between">
        <Link href="/" className="inline-flex min-h-11 items-center">
          <Wordmark />
        </Link>
        <Link href="/" className="inline-flex min-h-11 items-center text-ink-soft underline-offset-4 hover:underline">
          Back to website
        </Link>
      </header>
      <main id="main" className="mx-auto w-full max-w-[26rem] px-5 pb-16 pt-10 md:pt-[11vh]">
        {children}
      </main>
    </div>
  )
}
