import { storeConfig } from '@/config/store'

export interface PageMetaOptions {
  title?: string
  description?: string
  image?: string
  type?: 'website' | 'product'
}

function upsertMeta(attrName: 'name' | 'property', attrValue: string, content: string) {
  let tag = document.head.querySelector(`meta[${attrName}="${attrValue}"]`) as HTMLMetaElement | null
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute(attrName, attrValue)
    document.head.appendChild(tag)
  }
  tag.setAttribute('content', content)
}

export function setPageMeta(options: PageMetaOptions = {}) {
  const fullTitle = options.title
    ? `${options.title} — ${storeConfig.name}`
    : `${storeConfig.name} — ${storeConfig.tagline}`

  const description = options.description || storeConfig.description
  const type = options.type || 'website'

  document.title = fullTitle
  upsertMeta('name', 'description', description)
  upsertMeta('property', 'og:title', fullTitle)
  upsertMeta('property', 'og:description', description)
  upsertMeta('property', 'og:type', type)
  upsertMeta('property', 'og:site_name', storeConfig.name)
  upsertMeta('property', 'og:url', window.location.href)

  if (options.image) {
    const absImage = options.image.startsWith('http')
      ? options.image
      : `${window.location.origin}${options.image.startsWith('/') ? '' : '/'}${options.image}`
    upsertMeta('property', 'og:image', absImage)
  }
}
