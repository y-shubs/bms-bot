import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import ScrollReveal from './ScrollReveal'

interface FAQItem {
  q: string
  a: string
}

interface Props {
  items: FAQItem[]
  title?: string
}

export default function FAQ({ items, title = 'Frequently Asked Questions' }: Props) {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section className="py-24 bg-sand">
      <div className="max-w-3xl mx-auto px-6">
        <ScrollReveal>
          <h2 className="text-3xl md:text-4xl font-bold font-display text-center mb-12">{title}</h2>
        </ScrollReveal>
        <div className="space-y-3">
          {items.map((item, i) => (
            <ScrollReveal key={i} delay={i * 60}>
              <div className="bg-white rounded-2xl border border-sand-dark overflow-hidden">
                <button
                  className="w-full flex items-center justify-between px-6 py-5 text-left"
                  onClick={() => setOpen(open === i ? null : i)}
                >
                  <span className="font-semibold font-display text-ink pr-4">{item.q}</span>
                  <ChevronDown
                    size={18}
                    className={`shrink-0 text-teal transition-transform duration-200 ${open === i ? 'rotate-180' : ''}`}
                  />
                </button>
                {open === i && (
                  <div className="px-6 pb-5 text-sm text-ink-mid leading-relaxed border-t border-sand-dark pt-4">
                    {item.a}
                  </div>
                )}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
