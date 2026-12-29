'use client'

import { useState, type FormEvent } from 'react'
import { ArrowPillLabel } from '@/editable/components/ArrowPill'

/** Sends the request through the existing /api/contact route to the master panel. */
export function SubscribeForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [message, setMessage] = useState('')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const values = Object.fromEntries(new FormData(form).entries())
    setStatus('sending')
    setMessage('')
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, subject: 'Newsletter subscription', message: 'Please add me to the subscriber list.' }),
      })
      const data = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(data?.message || 'Your request was not sent. Try again in a moment.')
      form.reset()
      setStatus('done')
      setMessage('Your subscription request was sent.')
    } catch (error) {
      setStatus('error')
      setMessage(error instanceof Error ? error.message : 'Your request was not sent. Try again in a moment.')
    }
  }

  const field = 'h-12 w-full rounded-full border border-black bg-transparent px-5 text-base text-black placeholder:text-black/60'
  return (
    <form onSubmit={submit} className="mt-8 max-w-xl">
      <div className="grid gap-3 sm:grid-cols-2">
        <input name="name" required autoComplete="name" aria-label="Your name" placeholder="Your name" className={field} />
        <input name="email" type="email" required autoComplete="email" aria-label="Email address" placeholder="Email address" className={field} />
      </div>
      <input name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <button type="submit" disabled={status === 'sending'} className="group mt-4 rounded-full disabled:opacity-60">
        <ArrowPillLabel tone="dark">{status === 'sending' ? 'Sending' : 'Subscribe'}</ArrowPillLabel>
      </button>
      <p role="status" className="mt-3 min-h-6 text-sm font-medium">{message}</p>
    </form>
  )
}
