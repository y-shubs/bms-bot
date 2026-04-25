import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import Button from '../components/Button'
import ScrollReveal from '../components/ScrollReveal'

const allCaseStudies = [
  {
    tag: 'Manufacturing',
    company: 'SteelForm Industries',
    sector: 'Steel Fabrication',
    headline: '60% faster quote-to-order with full inventory visibility across 3 warehouses.',
    challenge: 'A 45-person fabrication business where quote-to-order took 3–5 days, inventory was tracked in spreadsheets, and sales had zero visibility into production status.',
    solution: 'We mapped their full operational flow, then connected Zoho CRM, Zoho Inventory, and a Monday.com production board — replacing spreadsheets with a single source of truth.',
    results: ['60% reduction in quote-to-order time', 'Real-time inventory across 3 warehouses', 'Production visibility for sales team', 'Zero spreadsheet dependency for ops'],
    tools: ['Zoho CRM', 'Zoho Inventory', 'Monday.com', 'Make'],
  },
  {
    tag: 'HubSpot',
    company: 'GrowthPath Agency',
    sector: 'Marketing Agency',
    headline: '3× pipeline visibility and 40% less manual data entry within 30 days.',
    challenge: 'A 12-person agency running deals across email, spreadsheets, and three different tools. No pipeline visibility for the director and constant manual updates wasting team time.',
    solution: 'Full HubSpot Sales Hub implementation with custom deal stages, automated task creation, and a revenue dashboard the director checks every morning.',
    results: ['3× pipeline visibility', '40% reduction in manual data entry', 'Onboarding process automated end-to-end', 'Revenue forecast accurate within 5%'],
    tools: ['HubSpot', 'Zapier', 'Slack'],
  },
  {
    tag: 'Operations',
    company: 'BrightField Logistics',
    sector: 'Freight & Logistics',
    headline: 'Six spreadsheets replaced with one unified operations dashboard.',
    challenge: 'Dispatch, inventory, client communications, and finance reporting all lived in separate spreadsheets. Cross-team updates were manual, slow, and error-prone.',
    solution: 'A Monday.com operations hub with Make automations connecting dispatch, inventory, and a client-facing portal — everything visible, nothing duplicated.',
    results: ['6 spreadsheets → 1 unified system', 'Dispatch-to-invoice time halved', 'Client portal launched with live delivery status', 'Finance reporting automated weekly'],
    tools: ['Monday.com', 'Make', 'Google Workspace'],
  },
  {
    tag: 'Zoho',
    company: 'Clearline Accounting',
    sector: 'Professional Services',
    headline: 'Zoho CRM + Books connected — clients onboarded in 24h instead of 5 days.',
    challenge: 'A 20-person accounting firm onboarding new clients manually: email trails, PDF contracts, manual Zoho Books entries. New clients took 5 days to fully activate.',
    solution: 'Automated Zoho CRM-to-Books pipeline: e-signatures triggered, client records created, onboarding tasks assigned — all without a single manual step.',
    results: ['Client onboarding: 5 days → 24 hours', 'Zero manual Zoho Books entry for new clients', 'E-signature completion rate up 35%', '10h/week saved across admin team'],
    tools: ['Zoho CRM', 'Zoho Books', 'Zoho Sign', 'Make'],
  },
  {
    tag: 'Web Design',
    company: 'Fenwick & Partners',
    sector: 'B2B Consultancy',
    headline: 'New website generating 2.4× more inbound enquiries within 60 days.',
    challenge: "An outdated website that wasn't mobile-optimised, had no clear CTA flow, and generated almost no organic leads. The team relied entirely on referrals.",
    solution: 'A conversion-optimised redesign with clear service messaging, integrated HubSpot lead capture, and a blog strategy targeting 8 high-intent keywords.',
    results: ['2.4× increase in inbound enquiries', 'Page 1 ranking for 6 target keywords', 'Average page load time under 2s', 'HubSpot integrated, every lead auto-enriched'],
    tools: ['React', 'HubSpot', 'Google Search Console'],
  },
  {
    tag: 'Manufacturing',
    company: 'Apex Precision Components',
    sector: 'CNC Machining',
    headline: 'Dealer CRM and production scheduling connected for the first time.',
    challenge: 'A CNC machining business with 6 dealer relationships managed entirely over email. No pipeline tracking, no production-to-dealer visibility, missed delivery estimates.',
    solution: 'HubSpot CRM for dealer pipeline management, connected to a Monday.com production board via Make — dealers now get automated delivery notifications.',
    results: ['Dealer pipeline visible for the first time', 'On-time delivery rate up from 71% to 94%', 'Automated delivery notifications for all dealers', 'Sales director reclaimed 6h/week from reporting'],
    tools: ['HubSpot', 'Monday.com', 'Make'],
  },
]

const tags = ['All', 'Manufacturing', 'HubSpot', 'Zoho', 'Operations', 'Web Design']

export default function CaseStudies() {
  const [activeTag, setActiveTag] = useState('All')
  const filtered = activeTag === 'All' ? allCaseStudies : allCaseStudies.filter((cs) => cs.tag === activeTag)

  return (
    <main className="pt-24">
      {/* Hero */}
      <section className="py-20 bg-sand">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <ScrollReveal>
            <h1 className="text-4xl md:text-6xl font-bold font-display">Real results</h1>
            <p className="mt-6 text-lg text-ink-mid max-w-xl mx-auto leading-relaxed">
              Every engagement is different. Here's what happens when process-first systems meet businesses ready to grow.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Filter */}
      <div className="sticky top-[72px] z-40 bg-white border-b border-sand-dark">
        <div className="max-w-7xl mx-auto px-6 py-3 flex gap-2 overflow-x-auto scrollbar-none">
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className={`shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                activeTag === tag
                  ? 'bg-teal text-white'
                  : 'bg-sand text-ink-mid hover:bg-teal-light hover:text-teal'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Case study cards */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6 space-y-8">
          {filtered.map((cs, i) => (
            <ScrollReveal key={cs.company} delay={i * 60}>
              <div className="bg-sand rounded-2xl border border-sand-dark p-8 md:p-10">
                <div className="flex flex-col md:flex-row md:items-start gap-8">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-xs font-semibold uppercase tracking-wider text-teal bg-teal-light px-3 py-1 rounded-full">
                        {cs.tag}
                      </span>
                      <span className="text-xs text-ink-soft">{cs.sector}</span>
                    </div>
                    <h2 className="text-xl md:text-2xl font-bold font-display text-ink">{cs.company}</h2>
                    <p className="mt-2 text-ink-mid font-medium">{cs.headline}</p>

                    <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft mb-2">Challenge</p>
                        <p className="text-sm text-ink-mid leading-relaxed">{cs.challenge}</p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft mb-2">Solution</p>
                        <p className="text-sm text-ink-mid leading-relaxed">{cs.solution}</p>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {cs.tools.map((t) => (
                        <span key={t} className="text-xs bg-white border border-sand-dark text-ink-soft px-2.5 py-1 rounded-full">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="md:w-56 shrink-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft mb-3">Results</p>
                    <ul className="space-y-2">
                      {cs.results.map((r) => (
                        <li key={r} className="text-sm font-medium text-ink bg-white rounded-xl px-4 py-2.5 border border-sand-dark">
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-ink text-white text-center">
        <div className="max-w-2xl mx-auto px-6">
          <ScrollReveal>
            <h2 className="text-3xl font-bold font-display">Your business could be next</h2>
            <p className="mt-4 text-white/60 leading-relaxed">
              Book a free strategy call to find out what results are realistic for your specific situation.
            </p>
            <Button href="/contact#strategy-call" variant="primary" className="mt-8 text-base px-8 py-4" trackLabel="case_studies_cta">
              Book a Free Strategy Call <ArrowRight size={16} />
            </Button>
          </ScrollReveal>
        </div>
      </section>
    </main>
  )
}
