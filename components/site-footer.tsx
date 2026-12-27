'use client'

import { useState } from 'react'
import { links } from '@/lib/site-data'
import { InkLink } from '@/components/ink-link'
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react'

export function SiteFooter() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    reason: '',
    subject: '',
    message: '',
    botcheck: '', // Honeypot field
  })

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  // Email validation helper
  const isValidEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  }

  const isFormValid =
    formData.name.trim().length > 0 &&
    formData.name.length <= 50 &&
    isValidEmail(formData.email) &&
    formData.email.length <= 100 &&
    formData.reason.trim().length > 0 &&
    formData.subject.trim().length > 0 &&
    formData.subject.length <= 50 &&
    formData.message.trim().length > 0 &&
    formData.message.length <= 500

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isFormValid || status === 'submitting') return

    setStatus('submitting')
    setErrorMessage('')

    try {
      // NOTE: Replace the access_key below with your Web3Forms access key if desired.
      const accessKey = '334cf092-dbe2-475a-a7e7-1a4257e1c512'

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: formData.name,
          email: formData.email,
          reason: formData.reason,
          subject: formData.subject,
          message: formData.message,
          botcheck: formData.botcheck,
        }),
      })

      const result = await response.json()

      if (result.success) {
        setStatus('success')
        setFormData({
          name: '',
          email: '',
          reason: '',
          subject: '',
          message: '',
          botcheck: '',
        })
      } else {
        setStatus('error')
        setErrorMessage(result.message || 'Something went wrong. Please try again.')
      }
    } catch {
      setStatus('error')
      setErrorMessage('Network error. Please check your connection and try again.')
    }
  }

  return (
    <footer
      id="contact"
      className="mt-8 border-t-[2.5px] border-foreground bg-secondary"
    >
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-12 px-5 py-14">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          {/* Responsive Contact Form */}
          <div className="ink-box flex flex-1 flex-col rounded-2xl bg-card p-6 md:p-8 order-2 md:order-1">
            <h3 className="font-display text-2xl text-foreground mb-4">Send a message</h3>

            {status === 'success' ? (
              <div className="flex flex-col items-center justify-center gap-3 py-10 text-center">
                <CheckCircle2 className="size-12 text-primary" />
                <p className="font-display text-xl text-foreground">Thanks for reaching out!</p>
                <p className="text-sm text-muted-foreground max-w-md">
                  Your message has been sent successfully. I&apos;ll get back to you soon.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="mt-4 rounded-full border-2 border-foreground bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground ink-lift"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                {/* Honeypot Spam Protection */}
                <input
                  type="checkbox"
                  name="botcheck"
                  className="hidden"
                  style={{ display: 'none' }}
                  value={formData.botcheck}
                  onChange={(e) => setFormData({ ...formData, botcheck: e.target.value })}
                  tabIndex={-1}
                  autoComplete="off"
                />

                {/* Name */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className="text-sm font-semibold text-foreground">
                    Name <span className="text-destructive">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <input
                      type="text"
                      id="name"
                      required
                      maxLength={50}
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full rounded-xl border-2 border-foreground bg-background px-4 py-2.5 pr-16 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                    <span className="absolute right-3.5 text-xs text-muted-foreground pointer-events-none">
                      {formData.name.length}/50
                    </span>
                  </div>
                </div>

                {/* Email */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="text-sm font-semibold text-foreground">
                    Email <span className="text-destructive">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <input
                      type="email"
                      id="email"
                      required
                      maxLength={100}
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border-2 border-foreground bg-background px-4 py-2.5 pr-20 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                    <span className="absolute right-3.5 text-xs text-muted-foreground pointer-events-none">
                      {formData.email.length}/100
                    </span>
                  </div>
                </div>

                {/* Reason */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="reason" className="text-sm font-semibold text-foreground">
                    Reason <span className="text-destructive">*</span>
                  </label>
                  <select
                    id="reason"
                    required
                    value={formData.reason}
                    onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                    className="rounded-xl border-2 border-foreground bg-background px-4 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring invalid:text-muted-foreground/60"
                  >
                    <option value="" disabled>Select a reason...</option>
                    <option value="Job Offer">Job Offer</option>
                    <option value="Web or App Commission">Web or App Commission</option>
                    <option value="Question">Question</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {/* Subject */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="subject" className="text-sm font-semibold text-foreground">
                    Subject <span className="text-destructive">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <input
                      type="text"
                      id="subject"
                      required
                      maxLength={50}
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Brief subject of your message"
                      className="w-full rounded-xl border-2 border-foreground bg-background px-4 py-2.5 pr-16 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                    <span className="absolute right-3.5 text-xs text-muted-foreground pointer-events-none">
                      {formData.subject.length}/50
                    </span>
                  </div>
                </div>

                {/* Message */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="message" className="text-sm font-semibold text-foreground">
                    Message <span className="text-destructive">*</span>
                  </label>
                  <div className="relative">
                    <textarea
                      id="message"
                      required
                      maxLength={500}
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Write your message here..."
                      className="w-full rounded-xl border-2 border-foreground bg-background px-4 py-2.5 pb-7 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-ring resize-y"
                    />
                    <span className="absolute bottom-2.5 right-3.5 text-xs text-muted-foreground pointer-events-none bg-background/80 px-1 rounded">
                      {formData.message.length}/500
                    </span>
                  </div>
                </div>

                {status === 'error' && (
                  <div className="flex items-center gap-2 rounded-xl border-2 border-destructive bg-destructive/10 p-3 text-sm text-destructive">
                    <AlertCircle className="size-5 shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={!isFormValid || status === 'submitting'}
                  className="ink-box ink-lift mt-2 flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none transition-all"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="size-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="size-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          <div className="flex flex-col gap-4 md:w-1/3 order-1 md:order-2">
            <h2 className="font-display text-4xl text-balance text-foreground md:text-5xl">
              {"Let's connect."}
            </h2>
            <p className="leading-relaxed text-secondary-foreground text-pretty">
              Recruiters, inquirers, friends and family all welcome. Please reach out with any job offers, proposals, project ideas, questions or comments about my work. I aim to respond to all serious inquiries within two business days. I look forward to hearing from you.
            </p>
            <div className="mt-2 flex flex-wrap gap-3">
              <InkLink href={links.linkedin} variant="primary" external>
                LinkedIn
              </InkLink>
              <InkLink href={links.github} external>
                GitHub
              </InkLink>
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto flex w-full max-w-5xl flex-col sm:flex-row sm:items-center sm:justify-between gap-2 px-5 pb-8 text-sm text-secondary-foreground">
        <p>&copy; {new Date().getFullYear()} Lila Simpson</p>
        <p>Built with v0 by Vercel and Google AI Studio</p>
      </div>
    </footer>
  )
}
