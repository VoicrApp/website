export interface PageContent {
  meta: {
    title: string
    description: string
  }
  shell: {
    eyebrow: string
    badges?: { icon: string; label: string }[]
    headline: string
    headlineAccent: string
    subtitle?: string
    ctaLabel?: string
    ctaNote?: string
    sourceLabel?: string
    screenshotAlt?: string
  }
  features?: {
    eyebrow: string
    title: string
    subtitle: string
    items: {
      id: 'dictation' | 'notes' | 'writing'
      label: string
      title: string
      description: string
      steps: string[]
      note?: string
    }[]
  }
  makerNote?: {
    eyebrow: string
    title: string
    body: string
    linkLabel: string
  }
  sponsors?: {
    eyebrow: string
    title: string
    items: {
      id: 'pageree' | 'hypedesk' | 'erla'
      title: string
      description: string
    }[]
  }
  cta?: {
    eyebrow: string
    title: string
    subtitle: string
    buttonLabel: string
    /** `{version}` is replaced with the version in public/version.json. */
    note: string
  }
  footer: {
    links: { label: string; href: string }[]
    copyright: string
  }
}
