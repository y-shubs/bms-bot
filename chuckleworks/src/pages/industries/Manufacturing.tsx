import { ArrowRight, Factory, Workflow, Map, Wrench, Boxes, ClipboardCheck, Truck, Cog, AlertCircle } from 'lucide-react'
import Button from '../../components/Button'
import ScrollReveal from '../../components/ScrollReveal'
import FAQ from '../../components/FAQ'

const painPoints = [
  { icon: AlertCircle, text: 'Quote-to-order takes days, lost in email threads' },
  { icon: Boxes,       text: 'Inventory lives in spreadsheets — stockouts surprise everyone' },
  { icon: Cog,         text: 'Production schedule is on a whiteboard, invisible to sales' },
  { icon: Workflow,    text: 'Dealer and distributor pipeline is untracked and unmanaged' },
  { icon: ClipboardCheck, text: 'Quality, maintenance, and dispatch are fully disconnected' },
  { icon: Truck,       text: "Customers call for delivery updates because there's no tracking" },
]

const steps = [
  { n: '01', icon: Map,      title: 'Map',                desc: 'We walk your floor, sit with your team, and document the real flow — from first enquiry to final dispatch. No assumptions.' },
  { n: '02', icon: Workflow, title: 'Design',             desc: "We design pipelines and funnels that mirror your actual operating model. No template, no forcing your business into someone else's process." },
  { n: '03', icon: Wrench,   title: 'Select & Configure', desc: 'We choose the platform that fits the process — not vice versa. ERP, MRP, CRM, or a custom layer connecting the tools you already have.' },
  { n: '04', icon: Factory,  title: 'Integrate & Train',  desc: 'We connect shop floor data to dashboards, train your team, and stay close for the first 30 days to make sure it sticks.' },
]

const useCases = [
  { title: 'Quote-to-order automation',        desc: 'Sales to production handoff in minutes, not days. Triggered workflows, approval routing, and real-time status for the whole team.' },
  { title: 'Inventory & raw material visibility', desc: 'Real-time stock levels, reorder alerts, and supplier lead-time tracking — without a single spreadsheet.' },
  { title: 'Production scheduling visibility', desc: 'The shop floor schedule, visible to sales and operations in real time. No more "when will it be ready?" calls.' },
  { title: 'Dealer / distributor CRM',         desc: 'Pipeline tracking, quote management, and communication history for every dealer and distributor relationship.' },
  { title: 'Maintenance & quality workflows',  desc: 'Scheduled maintenance checklists, quality control sign-offs, and issue escalation — all tracked and timestamped.' },
  { title: 'Dispatch & delivery tracking',     desc: 'Customers get automated delivery notifications. Your team gets a real dispatch dashboard, not a shared inbox.' },
]

const toolkit = [
  { category: 'CRM & Sales',        tools: ['HubSpot', 'Zoho CRM', 'Pipedrive'] },
  { category: 'Operations & MRP',   tools: ['Monday.com', 'Katana', 'MRPeasy', 'ERPNext', 'Odoo', 'Zoho Inventory'] },
  { category: 'Custom Layer',       tools: ['Make', 'Zapier', 'n8n', 'Custom APIs', 'Barcode / scanning integrations'] },
]

const faqItems = [
  {
    q: 'We already have an ERP — can you integrate with it?',
    a: "Yes. We work around your existing ERP, connecting it to CRM, dispatch, and reporting layers rather than replacing it. We've integrated with SAP Business One, Odoo, ERPNext, Katana, and custom-built systems.",
  },
  {
    q: "We're a small manufacturer (10–50 people) — is this overkill?",
    a: 'Not at all. Our most impactful projects are with manufacturers at exactly this size — past the startup stage, feeling the pain of manual processes, but not yet ready for a full enterprise ERP. We right-size every solution.',
  },
  {
    q: 'How long does a manufacturing systems audit take?',
    a: 'The free audit call is 45 minutes. If you proceed, our discovery and process-mapping phase is typically 1–2 weeks before we begin the build. Full implementations usually take 6–12 weeks.',
  },
  {
    q: 'Do you work with made-to-order or made-to-stock manufacturers?',
    a: 'Both. The approach differs slightly — made-to-order relies more heavily on quote-to-production automation, while made-to-stock needs inventory forecasting and reorder rules. We design for your model.',
  },
  {
    q: 'What if our team is resistant to changing how they work?',
    a: "Change management is part of every project. We run training sessions, write team playbooks, and design systems that make the new way easier than the old way — that's the fastest path to adoption.",
  },
]

export default function Manufacturing() {
  return (
    <main className="pt-24">
      {/* Hero */}
      <section className="relative py-24 bg-ink text-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(45,184,127,0.15)_0%,_transparent_60%)] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 relative">
          <ScrollReveal>
            <span className="text-xs font-semibold uppercase tracking-widest text-teal">Manufacturing Vertical</span>
            <h1 className="mt-3 text-4xl md:text-6xl font-bold font-display max-w-3xl leading-tight">
              From shop floor to sales pipeline — built around how your business actually runs.
            </h1>
            <p className="mt-6 text-lg text-white/60 max-w-2xl leading-relaxed">
              We map your unique manufacturing workflows first, then build pipelines and funnels in the tools that fit — ERP, MRP, CRM, or custom.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Button href="/contact#manufacturing-audit" variant="primary" className="text-base px-8 py-4" trackLabel="manufacturing_hero_primary">
                Book a Free Manufacturing Systems Audit <ArrowRight size={16} />
              </Button>
              <Button href="#how-we-work" variant="ghost" className="text-white/80 hover:text-white text-base px-0 py-4" trackLabel="manufacturing_hero_secondary">
                See how we work <ArrowRight size={15} />
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Pain points */}
      <section className="py-24 bg-sand">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-14">
              <h2 className="text-3xl md:text-4xl font-bold font-display">Sound familiar?</h2>
              <p className="mt-4 text-ink-mid">These are the problems we hear from manufacturers every week.</p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {painPoints.map((p, i) => (
              <ScrollReveal key={p.text} delay={i * 60}>
                <div className="flex items-start gap-4 bg-white rounded-2xl p-6 border border-sand-dark">
                  <div className="w-9 h-9 rounded-xl bg-coral-light flex items-center justify-center shrink-0">
                    <p.icon size={18} className="text-coral" />
                  </div>
                  <p className="text-sm font-medium text-ink-mid leading-relaxed">{p.text}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* How we work */}
      <section id="how-we-work" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold font-display">Our process-first approach</h2>
              <p className="mt-4 text-ink-mid">We're tool-agnostic. Your process picks the platform.</p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <ScrollReveal key={step.n} delay={i * 80}>
                <div className="flex flex-col">
                  <div className="w-12 h-12 rounded-xl bg-teal-light flex items-center justify-center mb-4">
                    <step.icon size={22} className="text-teal" />
                  </div>
                  <span className="text-3xl font-bold font-display text-teal/20">{step.n}</span>
                  <h3 className="mt-1 font-bold font-display text-ink text-xl">{step.title}</h3>
                  <p className="mt-2 text-sm text-ink-soft leading-relaxed">{step.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Use cases */}
      <section className="py-24 bg-sand">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-14">
              <h2 className="text-3xl md:text-4xl font-bold font-display">Use cases we solve</h2>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {useCases.map((uc, i) => (
              <ScrollReveal key={uc.title} delay={i * 60}>
                <div className="bg-white rounded-2xl p-7 border border-sand-dark hover:border-teal/30 hover:shadow-md transition-all">
                  <h3 className="font-bold font-display text-ink mb-2">{uc.title}</h3>
                  <p className="text-sm text-ink-soft leading-relaxed">{uc.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Toolkit */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-2xl md:text-3xl font-bold font-display">We work with what fits</h2>
              <p className="mt-3 text-ink-mid text-sm">No platform bias. We recommend the tool that serves your process.</p>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {toolkit.map((group, i) => (
              <ScrollReveal key={group.category} delay={i * 80}>
                <div className="bg-sand rounded-2xl p-6 border border-sand-dark">
                  <p className="text-xs font-semibold uppercase tracking-widest text-ink-soft mb-4">{group.category}</p>
                  <div className="flex flex-wrap gap-2">
                    {group.tools.map((t) => (
                      <span key={t} className="text-sm bg-white border border-sand-dark text-ink-mid px-3 py-1.5 rounded-full font-medium">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Case study */}
      <section className="py-20 bg-teal">
        <div className="max-w-5xl mx-auto px-6">
          <ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-white/60">Case Study</span>
                <h2 className="mt-2 text-2xl md:text-3xl font-bold font-display text-white">SteelForm Industries</h2>
                <p className="mt-4 text-white/80 leading-relaxed">
                  A mid-sized steel fabrication business with 3 warehouses, 45 staff, and a quote-to-order process taking 3–5 days. Sales had no visibility into production. Inventory was in spreadsheets.
                </p>
                <p className="mt-4 text-white/80 leading-relaxed">
                  We mapped their full flow, then connected Zoho CRM, Zoho Inventory, and a custom production scheduling board in Monday.com.
                </p>
              </div>
              <div className="space-y-4">
                {[
                  { metric: '60%', label: 'faster quote-to-order' },
                  { metric: '3 warehouses', label: 'with real-time inventory visibility' },
                  { metric: '0 spreadsheets', label: 'for production tracking' },
                  { metric: '2 weeks', label: 'to first results' },
                ].map((item) => (
                  <div key={item.label} className="bg-white/10 rounded-xl px-5 py-4 flex items-center justify-between">
                    <span className="text-sm text-white/70">{item.label}</span>
                    <span className="text-xl font-bold font-display text-white">{item.metric}</span>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <FAQ items={faqItems} title="Manufacturing questions" />

      {/* CTA */}
      <section className="py-20 bg-ink text-white text-center">
        <div className="max-w-2xl mx-auto px-6">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold font-display">Book a free manufacturing systems audit</h2>
            <p className="mt-4 text-white/60 leading-relaxed">
              45 minutes. We'll map where your biggest bottlenecks are and tell you exactly what a system fix would look like — no obligation.
            </p>
            <Button href="/contact#manufacturing-audit" variant="primary" className="mt-8 text-base px-8 py-4" trackLabel="manufacturing_cta">
              Book Your Free Audit <ArrowRight size={16} />
            </Button>
          </ScrollReveal>
        </div>
      </section>
    </main>
  )
}
