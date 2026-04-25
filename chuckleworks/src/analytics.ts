declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
    dataLayer?: unknown[]
  }
}

export function initAnalytics(measurementId: string) {
  if (typeof window === 'undefined' || !measurementId) return

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`
  document.head.appendChild(script)

  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', measurementId)
}

export function trackEvent(eventName: string, params?: Record<string, unknown>) {
  window.gtag?.('event', eventName, params)
}

export function trackPageView(path: string) {
  window.gtag?.('event', 'page_view', { page_path: path })
}
