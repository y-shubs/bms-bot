import { ArrowRight, CheckCircle2, Zap, BarChart3, Workflow, Globe, Factory } from 'lucide-react'
import Button from '../components/Button'
import ScrollReveal from '../components/ScrollReveal'

const services = [
  { icon: Globe,    title: 'Web Design & Dev',        desc: 'Conversion-focused, mobile-first websites built to generate leads.' },
  { icon: Zap,      title: 'HubSpot',                 desc: 'CRM setup, workflows, sequences, dashboards, and team training.' },
  { icon: Workflow, title: 'Zoho Suite',               desc: 'End-to-end Zoho implementation across CRM, Books, Inventory, and Campaigns.' },
  { icon: BarChart3,title: 'Monday.com',               desc: 'Boards, automations, and integrations for full operations clarity.' },
  { icon: Zap,      title: 'Custom Automations',       desc: 'Connect any tool to any tool — APIs, Make, Zapier, or custom builds.' },
  { icon: Factory,  title: 'Manufacturing Systems',    desc: 'Shop floor to sales pipeline — built around how your business runs.' },
]

const caseStudies = [
  {
    tag: 'Manufacturing',
    title: 'SteelForm Industries',
    result: '60% faster quote-to-order with full inventory visibility across 3 warehouses.',
    tools: ['Zoho CRM', 'Zoho Inventory', 'Make'],
  },
  {
    tag: 'HubSpot',
    title: 'GrowthPath Agency',
    result: '3× pipeline visibility, 40% reduction in manual data entry within 30 days.',
    tools: ['HubSpot', 'Zapier', 'Slack'],
  },
  {
    tag: 'Operations',
    title: 'BrightField Logistics',
    result: 'Unified dispatch, inventory, and client dashboards replacing 6 spreadsheets.',
    tools: ['Monday.com', 'Make', 'Google Sheets'],
  },
]

const stats = [
  { value: '120+', label: 'businesses automated' },
  { value: '4.8h',  label: 'avg. hours saved per week' },
  { value: '97%',   label: 'client retention rate' },
  { value: '30d',   label: 'avg. time to first results' },
]

const trust = ['HubSpot Partner', 'Zoho Partner', 'Monday.com Partner', 'Make Partner']

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="relative pt-36 pb-28 bg-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--color-teal-light)_0%,_transparent_60%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 text-center relative">
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 bg-teal-light text-teal text-xs font-semibold px-4 py-2 rounded-full mb-6 border border-teal/20">
              <CheckCircle2 size={13} /> Process-first consulting for SMEs
            </div>
          </ScrollReveal>
          <ScrollReveal delay={80}>
            <h1 className="text-5xl md:text-7xl font-bold font-display text-ink tracking-tight max-w-4xl mx-auto">
              Systems that mirror{' '}
              <span className="text-teal">how your business</span>{' '}
              actually runs
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={160}>
            <p className="mt-6 text-lg md:text-xl text-ink-mid max-w-2xl mx-auto leading-relaxed">
              We map your unique processes first, then build pipelines and funnels in the tools that fit — so your CRM, automations, and website work as one.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={240}>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="/contact#strategy-call" variant="primary" className="text-base px-8 py-4" trackLabel="hero_primary">
                Book a Free Strategy Call <ArrowRight size={16} />
              </Button>
              <Button href="/case-studies" variant="secondary" className="text-base px-8 py-4" trackLabel="hero_secondary">
                See Our Results
              </Button>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={320}>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              {trust.map((t) => (
                <span key={t} className="text-xs text-ink-soft bg-sand border border-sand-dark px-3 py-1.5 rounded-full font-medium">
                  {t}
                </span>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-ink py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((s, i) => (
              <ScrollReveal key={s.label} delay={i * 80}>
                <p className="text-3xl md:text-4xl font-bold font-display text-teal">{s.value}</p>
                <p className="mt-1 text-sm text-white/50">{s.label}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services overview */}
      <section className="py-24 bg-sand">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-14">
              <h2 className="text-3xl md:text-4xl font-bold font-display">One team, full stack</h2>
              <p className="mt-4 text-ink-mid">From your website to your shop floor — we own it end to end.</p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <ScrollReveal key={s.title} delay={i * 60}>
                <div className="bg-white rounded-2xl p-7 border border-sand-dark hover:border-teal/30 hover:shadow-md transition-all group">
                  <div className="w-10 h-10 rounded-xl bg-teal-light flex items-center justify-center mb-4 group-hover:bg-teal group-hover:text-white transition-colors">
                    <s.icon size={20} className="text-teal group-hover:text-white" />
                  </div>
                  <h3 className="font-semibold font-display text-ink mb-2">{s.title}</h3>
                  <p className="text-sm text-ink-soft leading-relaxed">{s.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal delay={200}>
            <div className="text-center mt-10">
              <Button href="/services" variant="secondary" trackLabel="home_services">
                Explore All Services <ArrowRight size={15} />
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* How we work */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-14">
              <h2 className="text-3xl md:text-4xl font-bold font-display">Process-first, not tool-first</h2>
              <p className="mt-4 text-ink-mid">We don't push a single platform. We study how your business operates, then choose and configure the right tools around it.</p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { n: '01', title: 'Map',      desc: 'We document your real operating flows — from first enquiry to final delivery.' },
              { n: '02', title: 'Design',   desc: 'We design pipelines and funnels that mirror your model, not a template.' },
              { n: '03', title: 'Build',    desc: 'We configure and connect the right tools — CRM, automation, website.' },
              { n: '04', title: 'Optimise', desc: 'Dashboards, training, and ongoing refinement so results compound over time.' },
            ].map((step, i) => (
              <ScrollReveal key={step.n} delay={i * 80}>
                <div className="relative pl-6 border-l-2 border-teal/20">
                  <span className="text-4xl font-bold font-display text-teal/20">{step.n}</span>
                  <h3 className="mt-1 font-semibold font-display text-ink text-lg">{step.title}</h3>
                  <p className="mt-2 text-sm text-ink-soft leading-relaxed">{step.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-20 bg-ink text-white">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-teal">Industry Vertical</span>
                <h2 className="mt-2 text-3xl md:text-4xl font-bold font-display">Built for manufacturers</h2>
                <p className="mt-4 text-white/60 max-w-lg leading-relaxed">
                  From shop floor to sales pipeline — we map your unique manufacturing workflows and build the systems that connect them. Quote-to-order, inventory, production scheduling, dealer CRM.
                </p>
              </div>
              <Button href="/industries/manufacturing" variant="primary" className="shrink-0" trackLabel="home_manufacturing">
                See our manufacturing approach <ArrowRight size={15} />
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Case studies */}
      <section className="py-24 bg-sand">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-14">
              <h2 className="text-3xl md:text-4xl font-bold font-display">Results, not promises</h2>
              <p className="mt-4 text-ink-mid">Real businesses, measurable outcomes.</p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {caseStudies.map((cs, i) => (
              <ScrollReveal key={cs.title} delay={i * 80}>
                <div className="bg-white rounded-2xl p-7 border border-sand-dark hover:border-teal/30 hover:shadow-md transition-all h-full flex flex-col">
                  <span className="text-xs font-semibold uppercase tracking-wider text-teal bg-teal-light px-3 py-1 rounded-full self-start">
                    {cs.tag}
                  </span>
                  <h3 className="mt-4 font-bold font-display text-ink text-lg">{cs.title}</h3>
                  <p className="mt-2 text-sm text-ink-soft leading-relaxed flex-1">{cs.result}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {cs.tools.map((t) => (
                      <span key={t} className="text-xs bg-sand border border-sand-dark text-ink-soft px-2.5 py-1 rounded-full">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal delay={200}>
            <div className="text-center mt-10">
              <Button href="/case-studies" variant="secondary" trackLabel="home_case_studies">
                View All Case Studies <ArrowRight size={15} />
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA strip */}
      <section className="py-20 bg-teal">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold font-display text-white">Ready to build systems that actually work?</h2>
            <p className="mt-4 text-white/80 text-lg">Book a free 30-minute strategy call. No pitch, no pressure — just a clear picture of what's possible.</p>
            <Button href="/contact#strategy-call" variant="coral" className="mt-8 text-base px-8 py-4" trackLabel="home_bottom_cta">
              Book Your Free Strategy Call <ArrowRight size={16} />
            </Button>
          </ScrollReveal>
        </div>
      </section>
    </main>
  )
}
