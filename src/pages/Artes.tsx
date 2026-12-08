import { useEffect, useState } from 'react'
import { ExternalLink, Image } from 'lucide-react'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { getEmbedUrl, loadArts, type ArtItem } from '../data/arts'

function InstagramEmbed({ item }: { item: ArtItem }) {
  const [loaded, setLoaded] = useState(false)
  return (
    <div className="relative bg-[#0c0c16] aspect-[4/5] overflow-hidden">
      {!loaded && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-muted">
          <div className="w-8 h-8 border-2 border-white/10 border-t-neon rounded-full animate-spin" />
          <span className="text-[11px] tracking-[0.16em] uppercase">Carregando arte...</span>
        </div>
      )}
      <iframe
        src={getEmbedUrl(item)}
        title={item.title}
        className="absolute inset-0 w-full h-full"
        loading="lazy"
        onLoad={() => setLoaded(true)}
        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
      />
    </div>
  )
}

export function Artes() {
  const [items, setItems] = useState<ArtItem[]>([])

  useEffect(() => {
    setItems(loadArts())
  }, [])

  return (
    <>
      <PageHero
        kicker="Artes"
        title="Galeria de artes"
        description="Minhas artes e ilustrações. Acompanhe também pelo Instagram."
        backgroundImage="assets/brand/banner-home.webp"
      />

      <section className="py-20 md:py-28 bg-ink">
        <div className="container-shell">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 pb-6 border-b border-white/6">
            <div>
              <p className="text-sm text-muted">
                <span className="text-paper font-semibold">{items.length}</span>{' '}
                {items.length === 1 ? 'arte na galeria' : 'artes na galeria'}
              </p>
            </div>
            <a
              href="https://www.instagram.com/odarkmangaka/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[12px] font-bold tracking-[0.18em] uppercase text-muted hover:text-paper transition-colors group"
            >
              @odarkmangaka
              <ExternalLink size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

          {items.length === 0 ? (
            <Reveal>
              <div className="border border-white/8 bg-surface/20 p-10 md:p-14 text-center">
                <div className="w-14 h-14 mx-auto mb-5 border border-white/10 bg-white/[0.03] flex items-center justify-center text-muted">
                  <Image size={24} />
                </div>
                <p className="font-display text-2xl md:text-3xl tracking-[0.04em] text-paper mb-3">
                  Galeria em atualização
                </p>
                <p className="text-muted text-sm leading-relaxed max-w-md mx-auto mb-6">
                  Novas artes serão publicadas em breve. Enquanto isso, acompanhe no Instagram.
                </p>
                <a
                  href="https://www.instagram.com/odarkmangaka/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Ver no Instagram <ExternalLink size={15} />
                </a>
              </div>
            </Reveal>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {items.map((item, i) => (
                <Reveal key={item.id} delay={i * 0.04}>
                  <article className="border border-white/8 bg-surface/20 overflow-hidden group">
                    <InstagramEmbed item={item} />
                    <div className="p-4 flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <p className="text-sm text-paper/90 font-medium truncate">{item.title}</p>
                        <p className="text-[11px] tracking-[0.12em] uppercase text-muted mt-1">{item.type === 'reel' ? 'Reel' : 'Post'}</p>
                      </div>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-9 h-9 inline-flex items-center justify-center text-muted hover:text-cyan hover:bg-white/[0.04] transition-colors shrink-0"
                        aria-label="Abrir no Instagram"
                        title="Abrir no Instagram"
                      >
                        <ExternalLink size={16} />
                      </a>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
