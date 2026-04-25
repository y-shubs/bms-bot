import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { CheckCircle2, Mail, Calendar, MessageSquare } from 'lucide-react'
import Button from '../components/Button'
import ScrollReveal from '../components/ScrollReveal'
import { trackEvent } from '../analytics'

const budgets = [
  'Under £2,000',
  '£2,000 – £5,000',
  '£5,000 – £10,000',
  '£10,000+',
  'Not sure yet',
]

const services = [
  'Web Design & Development',
  'HubSpot',
  'Zoho Suite',
  'Monday.com',
  'Custom Automation / Integration',
  'Manufacturing Systems',
  'Not sure — I need a recommendation',
]

interface FormState {
  name: string
  email: string
  company: string
  service: string
  budget: string
  message: string
}

const empty: FormState = { name: '', email: '', company: '', service: '', budget: '', message: '' }

export default function Contact() {
  const { hash } = useLocation()
  const isManufacturing = hash === '#manufacturing-audit'

  const [form, setForm] = useState<FormState>({
    ...empty,
    service: isManufacturing ? 'Manufacturing Systems' : '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState<Partial<FormState>>({})

  function validate() {
    const e: Partial<FormState> = {}
    if (!form.name.trim()) e.name = 'Required'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required'
    if (!form.company.trim()) e.company = 'Required'
    if (!form.service) e.service = 'Please select a service'
    return e
  }

  function handleChange(field: keyof FormState, value: string) {
    setForm((f) => ({ ...f, [field]: value }))
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    trackEvent('lead_form_submit', {
      service: form.service,
      budget: form.budget,
      source: isManufacturing ? 'manufacturing_audit' : 'strategy_call',
    })
    setSubmitted(true)
  }

  return (
    <main className="pt-24">
      {/* Hero */}
      <section className="py-16 bg-sand">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <ScrollReveal>
            <h1 className="text-4xl md:text-5xl font-bold font-display">
              {isManufacturing ? 'Book a free manufacturing systems audit' : 'Book a free strategy call'}
            </h1>
            <p className="mt-4 text-lg text-ink-mid max-w-xl mx-auto leading-relaxed">
              {isManufacturing
                ? "45 minutes. We'll map your biggest operational bottlenecks and tell you exactly what a system fix would look like — no obligation."
                : "30 minutes. No pitch, no pressure — just an honest conversation about what's possible for your business."}
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Left: what to expect */}
            <div className="lg:col-span-2">
              <ScrollReveal>
                <h2 className="text-xl font-bold font-display text-ink mb-6">What to expect</h2>
                <ul className="space-y-5">
                  {[
                    { icon: Calendar,       title: '30–45 minutes',     desc: 'A focused conversation — no lengthy discovery questionnaire beforehand.' },
                    { icon: MessageSquare,  title: 'Honest assessment',  desc: "We'll tell you what's realistic for your situation, including if we're not the right fit." },
                    { icon: CheckCircle2,   title: 'Clear next step',    desc: "You'll leave with a specific recommendation and, if relevant, a fixed-price proposal within 48h." },
                    { icon: Mail,           title: 'No spam',            desc: "Your details stay with us. We don't do cold email sequences." },
                  ].map((item) => (
                    <li key={item.title} className="flex gap-4">
                      <div className="w-9 h-9 rounded-xl bg-teal-light flex items-center justify-center shrink-0 mt-0.5">
                        <item.icon size={17} className="text-teal" />
                      </div>
                      <div>
                        <p className="font-semibold text-ink text-sm">{item.title}</p>
                        <p className="text-sm text-ink-soft mt-0.5 leading-relaxed">{item.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-10 p-5 bg-sand rounded-2xl border border-sand-dark">
                  <p className="text-sm font-semibold text-ink">Prefer email?</p>
                  <a href="mailto:hello@chuckleworks.com" className="text-sm text-teal font-medium hover:underline mt-1 block">
                    hello@chuckleworks.com
                  </a>
                </div>
              </ScrollReveal>
            </div>

            {/* Right: form */}
            <div className="lg:col-span-3">
              <ScrollReveal delay={80}>
                {submitted ? (
                  <div className="bg-teal-light border border-teal/20 rounded-2xl p-10 text-center">
                    <CheckCircle2 size={40} className="text-teal mx-auto mb-4" />
                    <h2 className="text-2xl font-bold font-display text-ink">We'll be in touch within 24 hours</h2>
                    <p className="mt-3 text-ink-mid leading-relaxed">
                      Thanks for reaching out. Check your inbox — we'll send a calendar invite to confirm the call time.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    {/* Name + Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-ink mb-1.5">Name *</label>
                        <input
                          type="text"
                          value={form.name}
                          onChange={(e) => handleChange('name', e.target.value)}
                          placeholder="Jane Smith"
                          className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition-colors focus:border-teal bg-sand ${errors.name ? 'border-coral' : 'border-sand-dark'}`}
                        />
                        {errors.name && <p className="text-xs text-coral mt-1">{errors.name}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-ink mb-1.5">Work email *</label>
                        <input
                          type="email"
                          value={form.email}
                          onChange={(e) => handleChange('email', e.target.value)}
                          placeholder="jane@company.com"
                          className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition-colors focus:border-teal bg-sand ${errors.email ? 'border-coral' : 'border-sand-dark'}`}
                        />
                        {errors.email && <p className="text-xs text-coral mt-1">{errors.email}</p>}
                      </div>
                    </div>

                    {/* Company */}
                    <div>
                      <label className="block text-sm font-semibold text-ink mb-1.5">Company *</label>
                      <input
                        type="text"
                        value={form.company}
                        onChange={(e) => handleChange('company', e.target.value)}
                        placeholder="Acme Ltd"
                        className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition-colors focus:border-teal bg-sand ${errors.company ? 'border-coral' : 'border-sand-dark'}`}
                      />
                      {errors.company && <p className="text-xs text-coral mt-1">{errors.company}</p>}
                    </div>

                    {/* Service */}
                    <div>
                      <label className="block text-sm font-semibold text-ink mb-1.5">What do you need help with? *</label>
                      <select
                        value={form.service}
                        onChange={(e) => handleChange('service', e.target.value)}
                        className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition-colors focus:border-teal bg-sand ${errors.service ? 'border-coral' : 'border-sand-dark'}`}
                      >
                        <option value="">Select a service…</option>
                        {services.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                      {errors.service && <p className="text-xs text-coral mt-1">{errors.service}</p>}
                    </div>

                    {/* Budget */}
                    <div>
                      <label className="block text-sm font-semibold text-ink mb-2">Budget range</label>
                      <div className="flex flex-wrap gap-2">
                        {budgets.map((b) => (
                          <button
                            type="button"
                            key={b}
                            onClick={() => handleChange('budget', b)}
                            className={`text-sm px-4 py-2 rounded-full border font-medium transition-colors ${
                              form.budget === b
                                ? 'bg-teal text-white border-teal'
                                : 'bg-sand border-sand-dark text-ink-mid hover:border-teal/40'
                            }`}
                          >
                            {b}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block text-sm font-semibold text-ink mb-1.5">Tell us about your situation</label>
                      <textarea
                        value={form.message}
                        onChange={(e) => handleChange('message', e.target.value)}
                        rows={4}
                        placeholder="What's the problem you're trying to solve? What tools are you using today?"
                        className="w-full rounded-xl border border-sand-dark px-4 py-3 text-sm outline-none transition-colors focus:border-teal bg-sand resize-none"
                      />
                    </div>

                    <Button type="submit" variant="primary" className="w-full justify-center text-base py-4" trackLabel="contact_form_submit">
                      {isManufacturing ? 'Book My Free Audit' : 'Book My Free Strategy Call'}
                    </Button>

                    <p className="text-xs text-ink-soft text-center">
                      We'll respond within one business day with a calendar link.
                    </p>
                  </form>
                )}
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
