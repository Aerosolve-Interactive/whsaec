import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import Glider, { LINE_ON_INK } from '@/components/drawings/Glider'
import { Wordmark } from '@/components/site/Brand'

/** Split screen for sign in and sign up: ink drawing panel, paper form panel. */
export default function AuthShell({ line, children }: { line: string; children: ReactNode }) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-[1.1fr_1fr]">
      <header className="on-ink relative overflow-hidden bg-ink text-paper max-lg:h-44">
        <div className="grid-ink absolute inset-0" aria-hidden="true" />
        <svg
          viewBox="0 0 800 900"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 hidden h-full w-full lg:block"
          aria-hidden="true"
        >
          <path d="M-20 760C120 740 180 700 232 604" fill="none" stroke="#3fa9d9" strokeWidth="2.5" strokeDasharray="1 10" strokeLinecap="round" />
          <path d="M640 312C700 270 760 256 840 262" fill="none" stroke="#3fa9d9" strokeOpacity="0.6" strokeWidth="2.5" strokeDasharray="1 10" strokeLinecap="round" />
          <Glider view={{ azimuth: 28, elevation: 38, pitch: 20, bank: -6, scale: 1.12, origin: [452, 440] }} skin={LINE_ON_INK} />
        </svg>
        <svg viewBox="0 0 400 176" preserveAspectRatio="xMaxYMid slice" className="absolute inset-0 h-full w-full lg:hidden" aria-hidden="true">
          <Glider view={{ azimuth: 28, elevation: 38, pitch: 16, scale: 0.33, origin: [322, 122] }} skin={{ ...LINE_ON_INK, width: 1.2 }} />
        </svg>
        <div className="relative flex h-full flex-col justify-between p-5 md:p-10">
          <Link href="/" className="inline-flex min-h-11 items-center self-start">
            <Wordmark full />
          </Link>
          <p className="display-lg max-w-md max-lg:max-w-48 max-lg:text-2xl">{line}</p>
        </div>
      </header>

      <main id="main" className="flex flex-col px-5 py-8 md:p-10">
        <Link href="/" className="inline-flex min-h-11 items-center gap-2 self-start font-medium text-ink-soft hover:text-ink">
          <ArrowLeft size={18} aria-hidden="true" />
          Back to website
        </Link>
        <div className="m-auto w-full max-w-md py-8">{children}</div>
      </main>
    </div>
  )
}
