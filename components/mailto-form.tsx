'use client'

import { useState, type FormEvent } from 'react'
import { CheckCircle2, Send } from 'lucide-react'
import { site } from '@/lib/site'

type Field = {
  name: string
  label: string
  type?: 'text' | 'email' | 'textarea' | 'select'
  placeholder?: string
  options?: string[]
  defaultValue?: string
  required?: boolean
  autoComplete?: string
}

export function MailtoForm({
  fields,
  subjectField,
  fixedSubject,
  submitLabel,
}: {
  fields: Field[]
  subjectField?: string
  fixedSubject?: string
  submitLabel: string
}) {
  const [sent, setSent] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const subject = fixedSubject ?? String(data.get(subjectField ?? 'subject') ?? 'Yaylo Support')
    const body = fields
      .filter((f) => f.name !== subjectField)
      .map((f) => `${f.label}: ${String(data.get(f.name) ?? '').trim()}`)
      .join('\n\n')
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  const inputClass =
    'w-full rounded-xl border border-input bg-[#0e1122] px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-400/30'

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      {fields.map((f) => (
        <div key={f.name} className="flex flex-col gap-2">
          <label htmlFor={f.name} className="text-sm font-medium text-foreground">
            {f.label}
            {f.required !== false && <span className="text-pink-400"> *</span>}
          </label>
          {f.type === 'textarea' ? (
            <textarea
              id={f.name}
              name={f.name}
              rows={5}
              required={f.required !== false}
              placeholder={f.placeholder}
              className={`${inputClass} resize-y`}
            />
          ) : f.type === 'select' ? (
            <select
              id={f.name}
              name={f.name}
              required={f.required !== false}
              defaultValue={f.defaultValue}
              className={inputClass}
            >
              {f.options?.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          ) : (
            <input
              id={f.name}
              name={f.name}
              type={f.type ?? 'text'}
              required={f.required !== false}
              placeholder={f.placeholder}
              autoComplete={f.autoComplete}
              className={inputClass}
            />
          )}
        </div>
      ))}

      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-gradient px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <Send className="size-4" aria-hidden />
        {submitLabel}
      </button>

      <p role="status" aria-live="polite" className="text-sm text-muted-foreground">
        {sent ? (
          <span className="flex items-start gap-2 text-foreground">
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-400" aria-hidden />
            Your email app has opened with your request. Please press send. If nothing opened, email us directly at{' '}
            {site.email}.
          </span>
        ) : (
          <>Submitting opens your email app with a pre-filled message addressed to {site.email}.</>
        )}
      </p>
    </form>
  )
}
