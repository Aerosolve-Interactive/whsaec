import type { ReactNode } from 'react'
import Link from 'next/link'
import { Words } from '@/components/motion/Line'
import { Wordmark } from '@/components/site/Brand'

/** Sign in and sign up: a panel of sky with one line, and the form beside it. */
export default function AuthShell({ line, children }: { line: string; children: ReactNode }) {
  return (
    <div className="grid min-h-dvh grid-rows-[auto_1fr] lg:grid-cols-2 lg:grid-rows-1">
      <header className="on-sky flex flex-col justify-between bg-sky-field px-5 md:px-10 lg:pb-10">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="inline-flex min-h-11 items-center">
            <Wordmark />
          </Link>
          <Link href="/" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
            Back to website
          </Link>
        </div>
        <p className="load-lines shout-xl hidden lg:block lg:text-[clamp(5rem,8.6vw,9rem)]"><Words>{line}</Words></p>
      </header>
      <main id="main" className="mx-auto w-full max-w-[28rem] px-5 pb-16 pt-10 lg:self-center lg:pt-16">
        {children}
      </main>
    </div>
  )
}
