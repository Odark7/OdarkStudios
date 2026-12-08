import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import type { NewsItem } from '../data/news'

export function NewsCard({ item }: { item: NewsItem }) {
  return (
    <article className="group bg-surface border border-white/6 overflow-hidden flex flex-col h-full">
      <Link
        to={`/noticias/${item.slug}`}
        className="relative aspect-[16/10] overflow-hidden bg-[#0c0c16] block border-b border-white/6"
        aria-label={item.title}
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_70%_at_25%_25%,rgba(168,85,247,0.28),transparent_70%),radial-gradient(ellipse_55%_60%_at_80%_75%,rgba(0,229,255,0.16),transparent_70%)]" />
        <div
          className="absolute inset-0 opacity-[0.10]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(245,245,255,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(245,245,255,0.35) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-display text-6xl md:text-7xl tracking-[0.1em] text-white/[0.08] select-none transition-transform duration-700 group-hover:scale-105">
            NOVIDADES
          </span>
        </div>
        <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-4">
          <span className="font-display text-xl md:text-2xl tracking-[0.08em] text-paper/85">
            ODARK NOVIDADES
          </span>
          <span className="w-8 h-px bg-neon/70 mb-2 shrink-0" />
        </div>
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1.5 bg-[#080812]/75 backdrop-blur-sm border border-white/10 text-[10px] font-bold tracking-[0.18em] uppercase text-cyan">
            {item.category}
          </span>
        </div>
      </Link>
      <div className="p-6 flex flex-col flex-1">
        <p className="text-[11px] tracking-[0.18em] text-muted uppercase mb-3 font-medium">
          {item.dateLabel}
        </p>
        <h3 className="font-display text-2xl md:text-[1.7rem] leading-[0.95] tracking-[0.02em] text-paper mb-3">
          <Link to={`/noticias/${item.slug}`} className="hover:text-neon transition-colors">
            {item.title}
          </Link>
        </h3>
        <p className="text-sm text-muted leading-relaxed line-clamp-3 mb-6">{item.excerpt}</p>
        <Link
          to={`/noticias/${item.slug}`}
          className="mt-auto inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.18em] uppercase text-paper hover:text-neon transition-colors group/link"
        >
          Ler notícia
          <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
        </Link>
      </div>
    </article>
  )
}
