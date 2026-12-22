'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

interface Ask {
  title: string
  body?: string
  action: string
  /** Label for the way out. Defaults to Cancel. */
  dismiss?: string
  danger?: boolean
}

/**
 * Promise-based stand-in for window.confirm, using the native <dialog> so
 * focus trapping and Escape come from the browser. Cancel is focused first.
 *
 *   const { confirm, dialog } = useConfirm()
 *   if (!(await confirm({ title: 'Delete this entry?', action: 'Delete' }))) return
 */
export function useConfirm() {
  const [ask, setAsk] = useState<Ask | null>(null)
  const ref = useRef<HTMLDialogElement>(null)
  const resolver = useRef<((ok: boolean) => void) | null>(null)

  const confirm = useCallback((next: Ask) => {
    setAsk(next)
    return new Promise<boolean>((resolve) => {
      resolver.current = resolve
    })
  }, [])

  useEffect(() => {
    if (ask) ref.current?.showModal()
  }, [ask])

  function settle(ok: boolean) {
    resolver.current?.(ok)
    resolver.current = null
    ref.current?.close()
    setAsk(null)
  }

  const dialog = ask && (
    <dialog
      ref={ref}
      aria-labelledby="confirm-title"
      onCancel={(e) => {
        e.preventDefault()
        settle(false)
      }}
      className="confirm m-auto w-[calc(100%-2.5rem)] max-w-md rounded border border-line bg-paper-hi p-6 text-ink backdrop:bg-ink/60 md:p-8"
    >
      <h2 id="confirm-title" className="title-md">{ask.title}</h2>
      {ask.body && <p className="mt-3 text-ink-soft">{ask.body}</p>}
      <div className="mt-7 flex flex-wrap justify-end gap-3">
        <button type="button" autoFocus onClick={() => settle(false)} className="btn btn-sm btn-line">
          {ask.dismiss ?? 'Cancel'}
        </button>
        <button type="button" onClick={() => settle(true)} className={`btn btn-sm ${ask.danger ? 'btn-danger' : 'btn-ink'}`}>
          {ask.action}
        </button>
      </div>
    </dialog>
  )

  return { confirm, dialog }
}
