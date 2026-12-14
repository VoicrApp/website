import type { PageContent } from '~/data/pages/types'
import type { InjectionKey } from 'vue'

const contentKey: InjectionKey<PageContent> = Symbol('page-content')

export function provideContent(content: PageContent) {
  provide(contentKey, content)
}

export function useContent(): PageContent {
  const content = inject(contentKey)
  if (!content) {
    throw new Error('useContent() called without provideContent(). Wrap your page with provideContent().')
  }
  return content
}
