export const API_BASE_URL = (import.meta.env.VITE_API_URL ?? 'http://localhost:3000/api').replace(/\/+$/, '')
export const MEDIA_BASE_URL = (import.meta.env.VITE_MEDIA_URL ?? 'http://localhost:3000').replace(/\/+$/, '')

export function resolveImageUrl(imageUrl?: string | null): string {
  if (!imageUrl) return '/rustacean-flat-happy.svg'
  if (imageUrl.startsWith('http://') || imageUrl.startsWith('https://')) return imageUrl
  if (imageUrl.startsWith('/')) return `${MEDIA_BASE_URL}${imageUrl}`
  return imageUrl
}
