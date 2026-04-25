import { ArrowRight, Heart, Lightbulb, Shield, Users } from 'lucide-react'
import Button from '../components/Button'
import ScrollReveal from '../components/ScrollReveal'

const values = [
  { icon: Lightbulb, title: 'Process before tools',    desc: 'We spend time understanding how you actually work before we open a single platform. The right configuration beats the right platform every time.' },
  { icon: Shield,    title: 'Honest recommendations',  desc: "If the tool you want isn't the right fit, we'll tell you. We'd rather lose a project than set you up for failure." },
  { icon: Users,     title: 'One team, full stack',     desc: 'No hand-offs between an agency for the website, a consultant for the CRM, and a freelancer for the automation. One team that owns all of it.' },
  { icon: Heart,     title: 'Outcomes, not deliverables', desc: 'We measure success by time saved and revenue gained — not by the number of workflows built or pages launched.' },
]

const partners = ['HubSpot Partner', 'Zoho Partner', 'Monday.com Partner', 'Make Partner']

export default function About() {
  return (
    <main className="pt-24">
      {/* Hero */}
      <section className="py-20 bg-sand">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-6xl font-bold font-display">We built ChuckleWorks because the alternative wasn't good enough</h1>
              <p className="mt-8 text-lg text-ink-mid leading-relaxed">
                Too many SMEs were getting sold platforms instead of solutions. A CRM vendor would sell HubSpot. A web agency would sell a website. An automation freelancer would build a Zapier flow. None of them talked to each other, and the business was left with disconnected tools and a pile of consultancy invoices.
              </p>
              <p className="mt-4 text-lg text-ink-mid leading-relaxed">
                We built ChuckleWorks to be the team that maps your business first, then builds everything end-to-end — accountable for the whole outcome.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold font-display text-center mb-14">How we work</h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((v, i) => (
              <ScrollReveal key={v.title} delay={i * 70}>
                <div className="flex gap-5 bg-sand rounded-2xl p-7 border border-sand-dark">
                  <div className="w-10 h-10 rounded-xl bg-teal-light flex items-center justify-center shrink-0">
                    <v.icon size={20} className="text-teal" />
                  </div>
                  <div>
                    <h3 className="font-semibold font-display text-ink mb-1">{v.title}</h3>
                    <p className="text-sm text-ink-soft leading-relaxed">{v.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-16 bg-sand border-y border-sand-dark">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <ScrollReveal>
            <p className="text-xs font-semibold uppercase tracking-widest text-ink-soft mb-8">Certified Partner Network</p>
            <div className="flex flex-wrap justify-center gap-4">
              {partners.map((p) => (
                <span key={p} className="bg-white border border-sand-dark text-ink-mid text-sm font-semibold px-5 py-2.5 rounded-full">
                  {p}
                </span>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <ScrollReveal>
            <blockquote className="text-2xl md:text-3xl font-bold font-display text-ink leading-snug text-center">
              "We map your unique business processes first, then build pipelines and funnels in the tools that fit — so your systems mirror how your business actually runs."
            </blockquote>
            <p className="mt-6 text-center text-ink-soft text-sm">The ChuckleWorks founding principle</p>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-ink text-white text-center">
        <div className="max-w-2xl mx-auto px-6">
          <ScrollReveal>
            <h2 className="text-3xl font-bold font-display">Work with us</h2>
            <p className="mt-4 text-white/60 leading-relaxed">
              Book a free 30-minute strategy call. We'll tell you honestly whether we're the right fit — and if we're not, we'll point you in the right direction.
            </p>
            <Button href="/contact#strategy-call" variant="primary" className="mt-8 text-base px-8 py-4" trackLabel="about_cta">
              Book a Free Strategy Call <ArrowRight size={16} />
            </Button>
          </ScrollReveal>
        </div>
      </section>
    </main>
  )
}
