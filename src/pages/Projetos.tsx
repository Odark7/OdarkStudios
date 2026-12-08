import { PageHero } from '../components/PageHero'
import { ProjectCard } from '../components/ProjectCard'
import { Reveal } from '../components/Reveal'
import { projects } from '../data/projects'

export function Projetos() {
  return (
    <>
      <PageHero
        kicker="Projetos"
        title="Nossos mundos"
        description="Conheça os projetos originais da ODARK STUDIOS. Cada obra é um universo próprio, criado com dedicação, identidade e visão artística."
      />

      <section className="py-20 md:py-28 bg-ink">
        <div className="container-shell">
          <div className="flex items-center justify-between gap-6 mb-10 pb-6 border-b border-white/6">
            <p className="text-sm text-muted">
              <span className="text-paper font-semibold">{projects.length}</span>{' '}
              {projects.length === 1 ? 'projeto publicado' : 'projetos publicados'}
            </p>
            <p className="text-[11px] tracking-[0.2em] uppercase text-muted">
              Mangás / Originais
            </p>
          </div>

          <div className="space-y-8">
            {projects.map((project, i) => (
              <Reveal key={project.slug} delay={i * 0.08}>
                <ProjectCard project={project} featured />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-[#0b0b16] border-t border-white/5">
        <div className="container-shell">
          <Reveal>
            <div className="border border-white/8 bg-surface/20 p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <p className="font-display text-2xl md:text-3xl tracking-[0.04em] text-paper mb-2">
                  Mais mundos estão a caminho.
                </p>
                <p className="text-muted text-sm md:text-base leading-relaxed max-w-xl">
                  A ODARK STUDIOS continua desenvolvendo novas histórias e projetos. Acompanhe
                  as novidades para descobrir os próximos lançamentos.
                </p>
              </div>
              <div className="shrink-0 flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase text-muted">
                <span className="w-2 h-2 bg-cyan animate-pulse" />
                Em desenvolvimento
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
