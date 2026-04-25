import { ArrowRight, CheckCircle2, Users, GitBranch, TrendingUp, BookOpen } from 'lucide-react'
import Button from '../../components/Button'
import ScrollReveal from '../../components/ScrollReveal'
import FAQ from '../../components/FAQ'

const deliverables = [
  { icon: Users,      title: 'CRM Setup & Data Migration',  desc: 'Clean data import, custom properties, pipeline stages, and deal structures built around your sales motion.' },
  { icon: GitBranch,  title: 'Workflows & Sequences',       desc: 'Automated lead nurture, task creation, internal notifications, and email sequences — no manual follow-up missed.' },
  { icon: TrendingUp, title: 'Reporting & Dashboards',      desc: 'Revenue attribution, pipeline health, activity tracking, and forecasting dashboards your team will actually use.' },
  { icon: BookOpen,   title: 'Training & Playbooks',        desc: 'Live team training sessions and written playbooks so adoption sticks and results compound over time.' },
]

const packages = [
  {
    name: 'Foundation',
    price: '£2,400',
    note: 'one-time',
    desc: 'For teams new to HubSpot who need a clean, working CRM fast.',
    includes: [
      'CRM & contact setup',
      'Up to 2 pipelines configured',
      'Basic workflow automation (5 workflows)',
      'Email templates set up',
      '1 dashboard built',
      '2 training sessions',
    ],
    cta: 'Get started',
    highlight: false,
  },
  {
    name: 'Growth',
    price: '£5,200',
    note: 'one-time',
    desc: 'For teams who want HubSpot fully powering their revenue operations.',
    includes: [
      'Everything in Foundation',
      'Full data migration & cleanup',
      'Up to 5 pipelines configured',
      'Advanced workflows & sequences',
      '3 dashboards (sales, marketing, ops)',
      '30-day post-launch support',
      '4 training sessions + playbook',
    ],
    cta: 'Most popular',
    highlight: true,
  },
  {
    name: 'Optimise',
    price: '£1,200/mo',
    note: 'retainer',
    desc: 'Ongoing HubSpot optimisation, new builds, and priority support.',
    includes: [
      'Monthly strategy session',
      'Up to 10h of builds per month',
      'New automation & workflow builds',
      'Data health monitoring',
      'Priority Slack support',
      'Quarterly review & roadmap',
    ],
    cta: 'Talk to us',
    highlight: false,
  },
]

const faqItems = [
  {
    q: "We're already on HubSpot but it's a mess — can you help?",
    a: "This is our most common starting point. We audit your portal, clean the data, redesign the workflows, and rebuild it around how your team actually sells — without losing your history or contacts.",
  },
  {
    q: 'Which HubSpot hubs do you work with?',
    a: "We work across Marketing Hub, Sales Hub, Service Hub, and Operations Hub. Our projects most commonly involve Sales + Marketing Hub, but we'll recommend the right hubs for your use case.",
  },
  {
    q: 'Do we need to purchase HubSpot separately?',
    a: 'Yes — HubSpot licences are separate from our implementation fees. As a HubSpot partner, we can help you choose the right tier and in some cases access partner discounts.',
  },
  {
    q: 'How do you handle data migration from our old CRM?',
    a: "We map fields from your current system, clean and deduplicate the data, then import it in a controlled way. We've migrated from Salesforce, Pipedrive, spreadsheets, and legacy systems.",
  },
]

export default function HubSpotPage() {
  return (
    <main className="pt-24">
      {/* Hero */}
      <section className="py-20 bg-sand">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="max-w-3xl">
              <span className="text-xs font-semibold uppercase tracking-widest text-teal">HubSpot Implementation</span>
              <h1 className="mt-3 text-4xl md:text-6xl font-bold font-display">
                HubSpot that works for your team, not against it
              </h1>
              <p className="mt-6 text-lg text-ink-mid leading-relaxed">
                We configure HubSpot around your actual sales motion — not a template. The result: better pipeline visibility, fewer dropped leads, and a CRM your team actually uses.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Button href="/contact#strategy-call" variant="primary" className="text-base px-8 py-4" trackLabel="hubspot_hero">
                  Book a Free HubSpot Audit <ArrowRight size={16} />
                </Button>
                <Button href="#packages" variant="secondary" className="text-base px-8 py-4">
                  See Packages
                </Button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* What we deliver */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <h2 className="text-3xl font-bold font-display text-center mb-12">What we deliver</h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {deliverables.map((d, i) => (
              <ScrollReveal key={d.title} delay={i * 70}>
                <div className="flex gap-5 bg-sand rounded-2xl p-7 border border-sand-dark">
                  <div className="w-10 h-10 rounded-xl bg-teal-light flex items-center justify-center shrink-0">
                    <d.icon size={20} className="text-teal" />
                  </div>
                  <div>
                    <h3 className="font-semibold font-display text-ink mb-1">{d.title}</h3>
                    <p className="text-sm text-ink-soft leading-relaxed">{d.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section id="packages" className="py-24 bg-sand">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-14">
              <h2 className="text-3xl md:text-4xl font-bold font-display">HubSpot packages</h2>
              <p className="mt-4 text-ink-mid">Fixed-scope builds so you know exactly what you're getting.</p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {packages.map((pkg, i) => (
              <ScrollReveal key={pkg.name} delay={i * 80}>
                <div className={`rounded-2xl p-8 border-2 h-full flex flex-col ${pkg.highlight ? 'border-teal bg-white shadow-xl relative' : 'border-sand-dark bg-white'}`}>
                  {pkg.highlight && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-teal text-white text-xs font-bold px-4 py-1 rounded-full">
                      Most Popular
                    </span>
                  )}
                  <p className="font-semibold font-display text-ink-soft text-sm">{pkg.name}</p>
                  <p className="mt-1 text-4xl font-bold font-display text-ink">{pkg.price}</p>
                  <p className="text-xs text-ink-soft mt-0.5">{pkg.note}</p>
                  <p className="mt-3 text-sm text-ink-mid leading-relaxed border-t border-sand-dark pt-4">{pkg.desc}</p>
                  <ul className="mt-5 space-y-2.5 flex-1">
                    {pkg.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-ink-mid">
                        <CheckCircle2 size={15} className="text-teal shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Button href="/contact#strategy-call" variant={pkg.highlight ? 'primary' : 'secondary'} className="mt-8 w-full justify-center" trackLabel={`hubspot_pkg_${pkg.name.toLowerCase()}`}>
                    {pkg.cta}
                  </Button>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal delay={200}>
            <p className="text-center mt-8 text-sm text-ink-soft">
              Need something custom? <a href="/contact" className="text-teal font-semibold hover:underline">Talk to us</a> — we scope bespoke projects too.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <FAQ items={faqItems} title="HubSpot questions" />

      {/* CTA */}
      <section className="py-20 bg-ink text-white text-center">
        <div className="max-w-2xl mx-auto px-6">
          <ScrollReveal>
            <h2 className="text-3xl font-bold font-display">Start with a free HubSpot audit</h2>
            <p className="mt-4 text-white/60">We'll review your current setup (or lack of one) and give you an honest recommendation — even if that means telling you HubSpot isn't the right fit.</p>
            <Button href="/contact#strategy-call" variant="primary" className="mt-8 text-base px-8 py-4" trackLabel="hubspot_bottom_cta">
              Book a Free HubSpot Audit <ArrowRight size={16} />
            </Button>
          </ScrollReveal>
        </div>
      </section>
    </main>
  )
}
