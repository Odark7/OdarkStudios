import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, Calendar, Tag } from 'lucide-react'
import { getNewsBySlug, newsItems } from '../data/news'
import { Reveal } from '../components/Reveal'

export function NoticiaDetalhe() {
  const { slug } = useParams<{ slug: string }>()
  const item = slug ? getNewsBySlug(slug) : undefined

  if (!item) {
    return (
      <section className="pt-32 pb-24 bg-ink min-h-[70vh]">
        <div className="container-shell">
          <p className="section-kicker mb-5">Notícia</p>
          <h1 className="section-title mb-6">Notícia não encontrada</h1>
          <p className="text-muted mb-8">A publicação que você procura não existe ou foi movida.</p>
          <Link to="/noticias" className="btn-primary">
            <ArrowLeft size={16} /> Voltar para notícias
          </Link>
        </div>
      </section>
    )
  }

  const others = newsItems.filter((n) => n.slug !== item.slug).slice(0, 2)

  return (
    <>
      <section className="page-hero">
        <div className="absolute inset-0" aria-hidden="true">
          <img
            src="assets/brand/banner-home.webp"
            alt=""
            className="w-full h-full object-cover object-[center_25%]"
            loading="eager"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#080812] via-[#080812]/84 to-[#080812]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080812] via-[#080812]/35 to-[#080812]/45" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_75%_35%,rgba(168,85,247,0.22),transparent_70%)]" />
        </div>
        <div className="page-hero-grid" aria-hidden="true" />
        <div className="container-shell relative">
          <Reveal>
            <Link
              to="/noticias"
              className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.18em] uppercase text-muted hover:text-paper transition-colors mb-8"
            >
              <ArrowLeft size={14} /> Voltar para notícias
            </Link>
          </Reveal>
          <Reveal>
            <div className="flex flex-wrap items-center gap-4 mb-5">
              <span className="inline-flex items-center gap-2 text-[11px] tracking-[0.16em] uppercase text-cyan">
                <Tag size={13} /> {item.category}
              </span>
              <span className="inline-flex items-center gap-2 text-[11px] tracking-[0.16em] uppercase text-muted">
                <Calendar size={13} /> {item.dateLabel}
              </span>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[0.92] tracking-[0.02em] text-paper max-w-[1100px] uppercase">
              {item.title}
            </h1>
          </Reveal>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-ink">
        <div className="container-shell">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            <div className="lg:col-span-7">
              <Reveal>
                <div className="border border-white/8 overflow-hidden bg-[#0c0c16] mb-10 relative aspect-[16/9] flex items-center justify-center">
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_70%_at_25%_25%,rgba(168,85,247,0.28),transparent_70%),radial-gradient(ellipse_55%_60%_at_80%_75%,rgba(0,229,255,0.16),transparent_70%)]" />
                  <div
                    className="absolute inset-0 opacity-[0.10]"
                    style={{
                      backgroundImage:
                        'linear-gradient(rgba(245,245,255,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(245,245,255,0.35) 1px, transparent 1px)',
                      backgroundSize: '32px 32px',
                    }}
                  />
                  <div className="relative text-center px-6">
                    <p className="font-display text-7xl md:text-8xl tracking-[0.1em] text-white/[0.08] select-none">NOVIDADES</p>
                    <p className="font-display text-2xl md:text-3xl tracking-[0.1em] text-paper/80 -mt-4 md:-mt-6">ODARK NOVIDADES</p>
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1.5 bg-[#080812]/75 backdrop-blur-sm border border-white/10 text-[10px] font-bold tracking-[0.18em] uppercase text-cyan">
                      {item.category}
                    </span>
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.08}>
                <div className="space-y-6">
                  {item.body.map((p, i) => (
                    <p key={i} className="text-muted text-base md:text-lg leading-relaxed">
                      {p}
                    </p>
                  ))}
                </div>
              </Reveal>
              {item.link && (
                <Reveal delay={0.14}>
                  <div className="mt-10">
                    <a
                      href={item.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary"
                    >
                      {item.link.label} <ArrowUpRight size={16} />
                    </a>
                  </div>
                </Reveal>
              )}
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={0.1}>
                <div className="border border-white/6 bg-surface/30 p-7 md:p-8 sticky top-28">
                  <p className="text-[11px] font-semibold tracking-[0.24em] text-cyan uppercase mb-6">
                    Sobre esta publicação
                  </p>
                  <dl className="space-y-4 mb-8">
                    <div className="flex justify-between gap-6 pb-4 border-b border-white/6">
                      <dt className="text-sm text-muted">Categoria</dt>
                      <dd className="text-sm text-paper">{item.category}</dd>
                    </div>
                    <div className="flex justify-between gap-6 pb-4 border-b border-white/6">
                      <dt className="text-sm text-muted">Data</dt>
                      <dd className="text-sm text-paper">{item.dateLabel}</dd>
                    </div>
                    <div className="flex justify-between gap-6">
                      <dt className="text-sm text-muted">Estúdio</dt>
                      <dd className="text-sm text-paper">ODARK STUDIOS</dd>
                    </div>
                  </dl>
                  <Link to="/noticias" className="btn-outline w-full justify-center">
                    Ver todas as notícias
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {others.length > 0 && (
        <section className="py-16 md:py-20 bg-[#0b0b16] border-t border-white/5">
          <div className="container-shell">
            <Reveal>
              <p className="section-kicker mb-5">Mais notícias</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="section-title mb-10">
                Continue <span className="text-neon">lendo</span>
              </h2>
            </Reveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {others.map((n) => (
                <Reveal key={n.slug}>
                  <Link
                    to={`/noticias/${n.slug}`}
                    className="group grid grid-cols-[120px_1fr] sm:grid-cols-[180px_1fr] border border-white/6 bg-surface/30 overflow-hidden hover:border-neon/30 transition-colors min-h-[160px]"
                  >
                    <div className="relative overflow-hidden bg-[#0c0c16] border-r border-white/6 flex items-center justify-center">
                      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_30%_30%,rgba(168,85,247,0.25),transparent_70%)]" />
                      <span className="relative font-display text-2xl tracking-[0.1em] text-white/15 select-none">NOVIDADES</span>
                    </div>
                    <div className="p-5 md:p-6 flex flex-col justify-center">
                      <p className="text-[10px] tracking-[0.16em] uppercase text-muted mb-2">{n.dateLabel}</p>
                      <h3 className="font-display text-xl md:text-2xl tracking-[0.02em] text-paper leading-[0.98] group-hover:text-neon transition-colors">
                        {n.title}
                      </h3>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
