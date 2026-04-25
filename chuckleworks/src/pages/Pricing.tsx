import { CheckCircle2, X, ArrowRight } from 'lucide-react'
import Button from '../components/Button'
import ScrollReveal from '../components/ScrollReveal'
import FAQ from '../components/FAQ'

const tiers = [
  {
    name: 'Starter',
    tagline: 'One problem, solved properly',
    price: '£1,800',
    note: 'from',
    desc: 'A focused, fixed-scope project on a single system — ideal for getting quick wins without a full engagement.',
    includes: [
      'Single system implementation',
      'Up to 2 weeks delivery',
      'Basic automation setup',
      '1 training session',
      'Handover documentation',
    ],
    notIncluded: ['Cross-system integrations', 'Ongoing support', 'Custom builds'],
    cta: 'Talk to us',
    highlight: false,
  },
  {
    name: 'Growth',
    tagline: 'The full stack, end to end',
    price: '£4,800',
    note: 'from',
    desc: 'Website + CRM + automations delivered as one connected system. Our most popular engagement for SMEs ready to scale.',
    includes: [
      'Website or CRM + automation (your choice)',
      'Up to 3 systems connected',
      'Advanced workflow automation',
      '2–4 dashboards built',
      '4 training sessions + playbook',
      '30-day post-launch support',
      'Dedicated Slack channel',
    ],
    notIncluded: ['Ongoing retainer support after 30 days'],
    cta: 'Most popular',
    highlight: true,
  },
  {
    name: 'Scale',
    tagline: 'Ongoing partner, not a one-off vendor',
    price: '£1,200',
    note: '/month',
    desc: 'A monthly retainer for businesses that want continuous optimisation, new automation builds, and strategic guidance.',
    includes: [
      'Up to 15h of builds per month',
      'Monthly strategy session',
      'Priority support (Slack, <4h response)',
      'Unlimited training requests',
      'Quarterly roadmap review',
      'New automation & integration builds',
      'Data health monitoring',
    ],
    notIncluded: [],
    cta: 'Talk to us',
    highlight: false,
  },
]

const comparison = [
  { feature: 'Website design & build',           starter: true,  growth: true,  scale: true },
  { feature: 'CRM setup & configuration',         starter: true,  growth: true,  scale: true },
  { feature: 'Workflow automation',               starter: 'Basic', growth: 'Advanced', scale: 'Unlimited' },
  { feature: 'Cross-system integrations',         starter: false, growth: true,  scale: true },
  { feature: 'Custom API / middleware builds',    starter: false, growth: false, scale: true },
  { feature: 'Reporting dashboards',             starter: '1',   growth: 'Up to 4', scale: 'Unlimited' },
  { feature: 'Training sessions',                starter: '1',   growth: '4 + playbook', scale: 'Unlimited' },
  { feature: 'Post-project support',             starter: false, growth: '30 days', scale: 'Ongoing' },
  { feature: 'Dedicated Slack channel',          starter: false, growth: true,  scale: true },
  { feature: 'Monthly strategy sessions',        starter: false, growth: false, scale: true },
]

const faqItems = [
  {
    q: 'Are these prices fixed or estimates?',
    a: "The prices shown are starting points. After a free discovery call we'll scope your project precisely and give you a fixed-price quote with no surprises. Larger or more complex projects are priced accordingly.",
  },
  {
    q: 'Can I start on Starter and move to Growth later?',
    a: "Absolutely. Many clients start with a focused Starter project (e.g. HubSpot setup) and then move into a Growth engagement once they've seen results. We make it seamless.",
  },
  {
    q: "What's included in the retainer hours?",
    a: "Retainer hours cover new automation builds, integration work, training, optimisation, and strategy. They don't cover licences or third-party tool costs. Unused hours don't roll over but we'll make sure they're always put to work.",
  },
  {
    q: 'Do you offer discounts for non-profits or early-stage startups?',
    a: 'Yes — we consider requests on a case-by-case basis. Reach out and tell us about your organisation.',
  },
  {
    q: "What if I need something that doesn't fit these tiers?",
    a: "Every business is different. We regularly scope fully bespoke projects — just book a call and we'll design a package around your specific needs and budget.",
  },
]

function Cell({ value }: { value: boolean | string }) {
  if (value === true) return <CheckCircle2 size={18} className="text-teal mx-auto" />
  if (value === false) return <X size={16} className="text-ink-soft/40 mx-auto" />
  return <span className="text-xs font-medium text-ink-mid">{value}</span>
}

export default function Pricing() {
  return (
    <main className="pt-24">
      {/* Hero */}
      <section className="py-20 bg-sand">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <ScrollReveal>
            <h1 className="text-4xl md:text-6xl font-bold font-display">Transparent pricing</h1>
            <p className="mt-6 text-lg text-ink-mid max-w-xl mx-auto leading-relaxed">
              Fixed-scope projects so you know exactly what you're getting. No retainer lock-ins on project work.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Pricing cards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            {tiers.map((tier, i) => (
              <ScrollReveal key={tier.name} delay={i * 80}>
                <div className={`rounded-2xl p-8 border-2 flex flex-col ${tier.highlight ? 'border-teal bg-white shadow-2xl relative' : 'border-sand-dark bg-sand'}`}>
                  {tier.highlight && (
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-teal text-white text-xs font-bold px-4 py-1.5 rounded-full">
                      Most Popular
                    </span>
                  )}
                  <p className="text-xs font-semibold uppercase tracking-widest text-ink-soft">{tier.name}</p>
                  <p className="mt-1 font-medium text-ink-mid text-sm">{tier.tagline}</p>
                  <div className="mt-4 flex items-end gap-1">
                    <span className="text-sm text-ink-soft">{tier.note}</span>
                    <span className="text-4xl font-bold font-display text-ink">{tier.price}</span>
                  </div>
                  <p className="mt-4 text-sm text-ink-mid leading-relaxed border-t border-sand-dark pt-4">{tier.desc}</p>
                  <ul className="mt-5 space-y-2.5">
                    {tier.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-ink-mid">
                        <CheckCircle2 size={15} className="text-teal shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                    {tier.notIncluded.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-ink-soft/60">
                        <X size={15} className="shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Button
                    href="/contact#strategy-call"
                    variant={tier.highlight ? 'primary' : 'secondary'}
                    className="mt-8 w-full justify-center"
                    trackLabel={`pricing_${tier.name.toLowerCase()}`}
                  >
                    {tier.name === 'Growth' ? 'Get started' : 'Talk to us'} <ArrowRight size={14} />
                  </Button>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal delay={200}>
            <p className="text-center mt-8 text-sm text-ink-soft">
              All prices exclude VAT. Third-party tool licences (HubSpot, Zoho, etc.) are separate.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Comparison table */}
      <section className="py-20 bg-sand">
        <div className="max-w-5xl mx-auto px-6">
          <ScrollReveal>
            <h2 className="text-2xl md:text-3xl font-bold font-display text-center mb-10">Compare plans</h2>
          </ScrollReveal>
          <ScrollReveal delay={80}>
            <div className="bg-white rounded-2xl border border-sand-dark overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-sand-dark">
                    <th className="text-left px-6 py-4 font-semibold font-display text-ink">Feature</th>
                    {tiers.map((t) => (
                      <th key={t.name} className={`px-6 py-4 text-center font-semibold font-display ${t.highlight ? 'text-teal' : 'text-ink'}`}>
                        {t.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((row, i) => (
                    <tr key={row.feature} className={i % 2 === 0 ? 'bg-sand/40' : ''}>
                      <td className="px-6 py-3.5 text-ink-mid">{row.feature}</td>
                      <td className="px-6 py-3.5 text-center"><Cell value={row.starter} /></td>
                      <td className="px-6 py-3.5 text-center"><Cell value={row.growth} /></td>
                      <td className="px-6 py-3.5 text-center"><Cell value={row.scale} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <FAQ items={faqItems} title="Pricing questions" />

      {/* CTA */}
      <section className="py-20 bg-ink text-white text-center">
        <div className="max-w-2xl mx-auto px-6">
          <ScrollReveal>
            <h2 className="text-3xl font-bold font-display">Get a precise quote</h2>
            <p className="mt-4 text-white/60 leading-relaxed">
              Book a free 30-minute strategy call. We'll scope your project and give you a fixed-price proposal within 48 hours.
            </p>
            <Button href="/contact#strategy-call" variant="primary" className="mt-8 text-base px-8 py-4" trackLabel="pricing_cta">
              Book a Free Strategy Call <ArrowRight size={16} />
            </Button>
          </ScrollReveal>
        </div>
      </section>
    </main>
  )
}
