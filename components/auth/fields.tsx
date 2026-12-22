'use client'

import { useId, useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'

export function GoogleButton({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="btn w-full gap-3 border-ink/45 bg-white hover:border-ink">
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
        <path fill="#4285F4" d="M16.51 8H8.98v3h4.3c-.18 1-.74 1.48-1.6 2.04v2.01h2.6a7.8 7.8 0 0 0 2.38-5.88c0-.57-.05-.66-.15-1.18z" />
        <path fill="#34A853" d="M8.98 17c2.16 0 3.97-.72 5.3-1.94l-2.6-2.04a4.8 4.8 0 0 1-7.18-2.54H1.83v2.07A8 8 0 0 0 8.98 17z" />
        <path fill="#FBBC05" d="M4.5 10.48A4.8 4.8 0 0 1 4.5 7.5V5.43H1.83a8 8 0 0 0 0 7.14z" />
        <path fill="#EA4335" d="M8.98 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58A8 8 0 0 0 1.83 5.43L4.5 7.5c.68-2.04 2.6-3.92 4.48-3.92z" />
      </svg>
      Continue with Google
    </button>
  )
}

export function OrRule() {
  return (
    <div className="my-6 flex items-center gap-4 text-sm text-ink-soft">
      <span className="h-px flex-1 bg-line" />
      or use your email
      <span className="h-px flex-1 bg-line" />
    </div>
  )
}

export function TextField({ label, ...props }: { label: string } & React.ComponentProps<'input'>) {
  const id = useId()
  return (
    <div>
      <label htmlFor={id} className="field-label">{label}</label>
      <input id={id} className="field" {...props} />
    </div>
  )
}

export function PasswordField(props: React.ComponentProps<'input'>) {
  const id = useId()
  const [shown, setShown] = useState(false)
  const Icon = shown ? EyeOff : Eye
  return (
    <div>
      <label htmlFor={id} className="field-label">Password</label>
      <div className="relative">
        <input id={id} type={shown ? 'text' : 'password'} className="field pr-12!" {...props} />
        <button
          type="button"
          onClick={() => setShown((s) => !s)}
          aria-label={shown ? 'Hide password' : 'Show password'}
          aria-pressed={shown}
          className="absolute right-0.5 top-0.5 grid h-11 w-11 place-items-center text-ink-soft hover:text-ink"
        >
          <Icon size={20} aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
