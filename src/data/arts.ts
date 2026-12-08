export type ArtItem = {
  id: string
  url: string
  shortcode: string
  type: 'p' | 'reel'
  title: string
  addedAt: string
}

const STORAGE_KEY = 'odark-arts-gallery'

// Galeria fixa (aparece para todos no site publicado/GitHub).
// Para adicionar, cole os links do Instagram aqui neste formato.
export const defaultArts: ArtItem[] = [
  {
    id: 'art-1',
    url: 'https://www.instagram.com/p/Df4VM01Di3k/',
    shortcode: 'Df4VM01Di3k',
    type: 'p',
    title: 'Arte ODARK 01',
    addedAt: '2026-04-08',
  },
  {
    id: 'art-2',
    url: 'https://www.instagram.com/p/DgkkpdjmqTt/',
    shortcode: 'DgkkpdjmqTt',
    type: 'p',
    title: 'Arte ODARK 02',
    addedAt: '2026-04-08',
  },
  {
    id: 'art-3',
    url: 'https://www.instagram.com/p/DdmpPYEGo5D/',
    shortcode: 'DdmpPYEGo5D',
    type: 'p',
    title: 'Arte ODARK 03',
    addedAt: '2026-04-08',
  },
  {
    id: 'art-4',
    url: 'https://www.instagram.com/p/DdZI2NMEVCI/',
    shortcode: 'DdZI2NMEVCI',
    type: 'p',
    title: 'Arte ODARK 04',
    addedAt: '2026-04-08',
  },
  {
    id: 'art-5',
    url: 'https://www.instagram.com/p/DcfBev0jSeK/',
    shortcode: 'DcfBev0jSeK',
    type: 'p',
    title: 'Arte ODARK 05',
    addedAt: '2026-04-08',
  },
]

export function parseInstagramUrl(input: string): { shortcode: string; type: 'p' | 'reel'; url: string } | null {
  const raw = input.trim()
  if (!raw) return null
  try {
    const u = new URL(raw.startsWith('http') ? raw : `https://${raw}`)
    if (!u.hostname.includes('instagram.com')) return null
    const parts = u.pathname.split('/').filter(Boolean)
    // /p/SHORTCODE/ or /reel/SHORTCODE/ or /reels/SHORTCODE/ or /tv/SHORTCODE/
    const pIndex = parts.findIndex((p) => p === 'p' || p === 'reel' || p === 'reels' || p === 'tv')
    if (pIndex !== -1 && parts[pIndex + 1]) {
      const type: 'p' | 'reel' = parts[pIndex] === 'p' ? 'p' : 'reel'
      const shortcode = parts[pIndex + 1].split('?')[0]
      const cleanUrl = `https://www.instagram.com/${type === 'p' ? 'p' : 'reel'}/${shortcode}/`
      return { shortcode, type, url: cleanUrl }
    }
    return null
  } catch {
    return null
  }
}

export function loadArts(): ArtItem[] {
  const base = [...defaultArts]
  if (typeof window === 'undefined') return base
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const local = raw ? (JSON.parse(raw) as ArtItem[]) : []
    const map = new Map<string, ArtItem>()
    for (const item of base) map.set(item.shortcode, item)
    if (Array.isArray(local)) {
      for (const item of local) map.set(item.shortcode, item)
    }
    // local additions first, then defaults (preserve default order for defaults)
    const localOnly = Array.isArray(local) ? local.filter((l) => !base.some((b) => b.shortcode === l.shortcode)) : []
    const merged = [...localOnly, ...base]
    // dedupe by shortcode preserving order
    const seen = new Set<string>()
    return merged.filter((i) => {
      if (!i?.shortcode || seen.has(i.shortcode)) return false
      seen.add(i.shortcode)
      return true
    })
  } catch {
    return base
  }
}

export function saveArts(items: ArtItem[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
}

export function addArt(url: string, title: string): { ok: true; item: ArtItem } | { ok: false; error: string } {
  const parsed = parseInstagramUrl(url)
  if (!parsed) {
    return { ok: false, error: 'Link inválido. Use um link de post ou reel do Instagram (ex.: https://www.instagram.com/p/ABC123/).' }
  }
  const items = loadArts()
  if (items.some((i) => i.shortcode === parsed.shortcode)) {
    return { ok: false, error: 'Essa arte já foi adicionada.' }
  }
  const item: ArtItem = {
    id: `art-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    url: parsed.url,
    shortcode: parsed.shortcode,
    type: parsed.type,
    title: title.trim() || 'Arte ODARK',
    addedAt: new Date().toISOString().slice(0, 10),
  }
  const next = [item, ...items]
  saveArts(next)
  return { ok: true, item }
}

export function removeArt(id: string): ArtItem[] {
  const items = loadArts().filter((i) => i.id !== id)
  saveArts(items)
  return items
}

export function getEmbedUrl(item: ArtItem): string {
  const base = item.type === 'p' ? 'p' : 'reel'
  return `https://www.instagram.com/${base}/${item.shortcode}/embed/captioned/`
}
