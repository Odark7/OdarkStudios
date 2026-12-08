import { PageHero } from '../components/PageHero'
import { NewsCard } from '../components/NewsCard'
import { Reveal } from '../components/Reveal'
import { newsItems } from '../data/news'

export function Noticias() {
  return (
    <>
      <PageHero
        kicker="Notícias"
        title="Novidades"
        description="Lançamentos, atualizações, bastidores e anúncios da ODARK STUDIOS. Acompanhe a evolução dos nossos universos."
      />

      <section className="py-20 md:py-28 bg-ink">
        <div className="container-shell">
          <div className="flex items-center justify-between gap-6 mb-10 pb-6 border-b border-white/6">
            <p className="text-sm text-muted">
              <span className="text-paper font-semibold">{newsItems.length}</span>{' '}
              {newsItems.length === 1 ? 'publicação' : 'publicações'}
            </p>
            <p className="text-[11px] tracking-[0.2em] uppercase text-muted">
              Atualizações / Lançamentos
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {newsItems.map((item, i) => (
              <Reveal key={item.slug} delay={i * 0.06}>
                <NewsCard item={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-[#0b0b16] border-t border-white/5">
        <div className="container-shell">
          <Reveal>
            <div className="border border-white/8 bg-surface/20 p-8 md:p-10">
              <p className="font-display text-2xl md:text-3xl tracking-[0.04em] text-paper mb-2">
                Fique por dentro.
              </p>
              <p className="text-muted text-sm md:text-base leading-relaxed max-w-2xl">
                Esta área foi preparada para receber novas publicações da ODARK STUDIOS,
                incluindo lançamentos, atualizações de mangás, novos projetos, anúncios,
                bastidores e eventos.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
