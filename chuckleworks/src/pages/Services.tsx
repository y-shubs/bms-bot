import { Link } from 'react-router-dom'
import { ArrowRight, Globe, Zap, Workflow, BarChart3, GitMerge, Factory } from 'lucide-react'
import Button from '../components/Button'
import ScrollReveal from '../components/ScrollReveal'
import FAQ from '../components/FAQ'

const services = [
  {
    icon: Globe,
    title: 'Web Design & Development',
    desc: 'Conversion-focused, mobile-first websites that generate leads from day one. We build on the stack that fits your team — no unnecessary complexity.',
    bullets: ['SEO-optimised architecture', 'Lead capture & CRM integration', 'Speed-optimised (Core Web Vitals)', 'CMS training included'],
    href: null,
    tag: null,
  },
  {
    icon: Zap,
    title: 'HubSpot',
    desc: 'Full HubSpot implementations — from initial setup to advanced automation sequences and revenue reporting.',
    bullets: ['CRM setup & data migration', 'Workflows & sequences', 'Sales pipeline configuration', 'Reporting & dashboards', 'Team training & playbooks'],
    href: '/services/hubspot',
    tag: 'Most popular',
  },
  {
    icon: Workflow,
    title: 'Zoho Suite',
    desc: 'End-to-end Zoho implementations across the entire suite — CRM, Books, Inventory, Campaigns, and more.',
    bullets: ['Zoho CRM setup', 'Zoho Books & Inventory', 'Cross-module automation', 'Zoho Analytics dashboards'],
    href: null,
    tag: null,
  },
  {
    icon: BarChart3,
    title: 'Monday.com',
    desc: 'Transform Monday.com from a task list into a full operational command centre with automations and integrations.',
    bullets: ['Board architecture design', 'Cross-board automations', 'Third-party integrations', 'Executive dashboards'],
    href: null,
    tag: null,
  },
  {
    icon: GitMerge,
    title: 'Custom Automations & Integrations',
    desc: 'Connect any tool to any tool — APIs, Make, Zapier, or fully custom builds. We make your stack talk to itself.',
    bullets: ['Make / Zapier / n8n flows', 'REST API integrations', 'Custom middleware builds', 'Webhook & event pipelines'],
    href: null,
    tag: null,
  },
  {
    icon: Factory,
    title: 'Manufacturing Systems',
    desc: 'Specialist expertise for production businesses — from quote-to-order automation to shop-floor-to-dashboard visibility.',
    bullets: ['Quote-to-order automation', 'Inventory & MRP integration', 'Production scheduling visibility', 'Dealer / distributor CRM'],
    href: '/industries/manufacturing',
    tag: 'Industry vertical',
  },
]

const faqItems = [
  {
    q: 'Do you lock us into a specific platform?',
    a: "Never. We're tool-agnostic. We spend time understanding your processes first, then recommend the platform that fits best — whether that's HubSpot, Zoho, Monday.com, or a custom build. We have no financial incentive to push one platform over another (beyond our certified partnerships).",
  },
  {
    q: 'What size businesses do you typically work with?',
    a: 'Small and mid-sized businesses with 5–200 employees who are past the startup phase and feeling the pain of disconnected tools, manual processes, or an underperforming website. Our sweet spot is founder-led or operations-led teams ready to invest in systems.',
  },
  {
    q: 'How long does a typical project take?',
    a: "A focused implementation (e.g. HubSpot CRM setup + workflows) typically takes 3–6 weeks. A full-stack engagement (website + CRM + automations) is usually 8–14 weeks. We'll give you a precise timeline after the discovery call.",
  },
  {
    q: 'Do you offer ongoing support after the project?',
    a: 'Yes. Most clients move onto a monthly retainer after the build phase for ongoing optimisation, new automation builds, training, and support. Retainers start from a fixed monthly hours package.',
  },
  {
    q: "What if we already have a CRM but it's not set up well?",
    a: "That's actually our most common starting point. We audit your current setup, clean the data, redesign the workflows, and rebuild it around how your team actually sells — without losing history.",
  },
]

export default function Services() {
  return (
    <main className="pt-24">
      {/* Hero */}
      <section className="py-20 bg-sand">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-4xl md:text-6xl font-bold font-display">What we do</h1>
              <p className="mt-6 text-lg text-ink-mid leading-relaxed">
                One accountable partner across website, CRM, automations, and dashboards. We don't hand you off between agencies.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Manufacturing callout */}
      <div className="bg-coral/10 border-y border-coral/20">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center gap-4 justify-between">
          <p className="text-sm font-medium text-ink">
            <span className="font-bold text-coral">Work in manufacturing?</span> See our process-first approach for production businesses.
          </p>
          <Link to="/industries/manufacturing" className="text-sm font-semibold text-coral hover:underline flex items-center gap-1 shrink-0">
            Manufacturing vertical <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      {/* Service cards */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 space-y-6">
          {services.map((s, i) => (
            <ScrollReveal key={s.title} delay={i * 60}>
              <div className="bg-sand rounded-2xl border border-sand-dark p-8 md:p-10 flex flex-col md:flex-row gap-8">
                <div className="shrink-0">
                  <div className="w-12 h-12 rounded-xl bg-teal-light flex items-center justify-center">
                    <s.icon size={22} className="text-teal" />
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-xl font-bold font-display text-ink">{s.title}</h2>
                    {s.tag && (
                      <span className="text-xs font-semibold bg-teal text-white px-2.5 py-1 rounded-full">{s.tag}</span>
                    )}
                  </div>
                  <p className="text-ink-mid leading-relaxed mb-4">{s.desc}</p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-2 text-sm text-ink-mid">
                        <span className="w-1.5 h-1.5 rounded-full bg-teal shrink-0" />
                        {b}
                      </li>
                    ))}
                  </ul>
                  {s.href && (
                    <div className="mt-5">
                      <Link to={s.href} className="inline-flex items-center gap-1 text-sm font-semibold text-teal hover:text-teal-dark transition-colors">
                        Learn more <ArrowRight size={14} />
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <FAQ items={faqItems} title="Common questions about our services" />

      {/* CTA */}
      <section className="py-20 bg-ink text-white text-center">
        <div className="max-w-2xl mx-auto px-6">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold font-display">Not sure where to start?</h2>
            <p className="mt-4 text-white/60 leading-relaxed">Book a free strategy call and we'll tell you exactly which service will move the needle fastest for your business.</p>
            <Button href="/contact#strategy-call" variant="primary" className="mt-8 text-base px-8 py-4" trackLabel="services_cta">
              Book a Free Strategy Call <ArrowRight size={16} />
            </Button>
          </ScrollReveal>
        </div>
      </section>
    </main>
  )
}
