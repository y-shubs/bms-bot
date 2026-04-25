import { type ReactNode } from 'react'
import { trackEvent } from '../analytics'

type Variant = 'primary' | 'secondary' | 'ghost' | 'coral'

interface Props {
  children: ReactNode
  variant?: Variant
  href?: string
  onClick?: () => void
  className?: string
  type?: 'button' | 'submit'
  trackLabel?: string
}

const base = 'inline-flex items-center gap-2 font-semibold rounded-full px-6 py-3 text-sm transition-all duration-200 cursor-pointer'

const variants: Record<Variant, string> = {
  primary:   'bg-teal text-white hover:bg-teal-dark shadow-md hover:shadow-lg hover:-translate-y-0.5',
  secondary: 'border-2 border-teal text-teal hover:bg-teal hover:text-white',
  ghost:     'text-ink-mid hover:text-ink underline-offset-4 hover:underline px-2 py-1',
  coral:     'bg-coral text-white hover:bg-coral-dark shadow-md hover:shadow-lg hover:-translate-y-0.5',
}

export default function Button({ children, variant = 'primary', href, onClick, className = '', type = 'button', trackLabel }: Props) {
  const cls = `${base} ${variants[variant]} ${className}`

  const handleClick = () => {
    if (trackLabel) trackEvent('cta_click', { label: trackLabel })
    onClick?.()
  }

  if (href) {
    return (
      <a href={href} className={cls} onClick={handleClick}>
        {children}
      </a>
    )
  }
  return (
    <button type={type} className={cls} onClick={handleClick}>
      {children}
    </button>
  )
}
