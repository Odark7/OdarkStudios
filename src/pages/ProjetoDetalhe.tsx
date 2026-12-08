import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { getProjectBySlug, projects } from '../data/projects'
import { Reveal } from '../components/Reveal'

export function ProjetoDetalhe() {
  const { slug } = useParams<{ slug: string }>()
  const project = slug ? getProjectBySlug(slug) : undefined

  if (!project) {
    return (
      <section className="pt-32 pb-24 bg-ink min-h-[70vh]">
        <div className="container-shell">
          <p className="section-kicker mb-5">Projeto</p>
          <h1 className="section-title mb-6">Projeto não encontrado</h1>
          <p className="text-muted mb-8">O projeto que você procura não existe ou foi movido.</p>
          <Link to="/projetos" className="btn-primary">
            <ArrowLeft size={16} /> Voltar para projetos
          </Link>
        </div>
      </section>
    )
  }

  const others = projects.filter((p) => p.slug !== project.slug)

  return (
    <>
      <section className="page-hero pb-0">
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
              to="/projetos"
              className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.18em] uppercase text-muted hover:text-paper transition-colors mb-8"
            >
              <ArrowLeft size={14} /> Voltar para projetos
            </Link>
          </Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <div className="lg:col-span-7 pb-10 md:pb-14">
              <Reveal>
                <div className="flex flex-wrap items-center gap-3 mb-5">
                  <span className="px-3 py-1.5 bg-neon/15 border border-neon/30 text-[10px] font-bold tracking-[0.18em] uppercase text-neon">
                    {project.category}
                  </span>
                  <span className="px-3 py-1.5 bg-white/5 border border-white/10 text-[10px] font-bold tracking-[0.18em] uppercase text-muted">
                    {project.status}
                  </span>
                </div>
              </Reveal>
              <Reveal delay={0.06}>
                <h1 className="display-title text-paper max-w-[980px]">
                  {project.title}
                  <span className="text-neon">.</span>
                </h1>
              </Reveal>
              <Reveal delay={0.12}>
                <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                  <p className="text-muted">
                    <span className="text-paper/60">Autor:</span>{' '}
                    <span className="text-paper">{project.author}</span>
                  </p>
                  {project.rating && (
                    <p className="text-muted">
                      <span className="text-paper/60">Classificação:</span>{' '}
                      <span className="text-paper">{project.rating}</span>
                    </p>
                  )}
                </div>
              </Reveal>
              <Reveal delay={0.16}>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.genres.map((g) => (
                    <span
                      key={g}
                      className="text-[11px] tracking-[0.14em] uppercase text-cyan border border-cyan/20 px-3 py-1.5"
                    >
                      {g}
                    </span>
                  ))}
                </div>
              </Reveal>
            </div>
            <div className="lg:col-span-5">
              <Reveal delay={0.1}>
                <div className="relative max-w-[420px] ml-auto">
                  <div className="absolute -inset-3 border border-white/6" />
                  <div className="relative aspect-[3/4.2] bg-surface overflow-hidden border border-white/8">
                    <img
                      src={project.cover}
                      alt={`Capa de ${project.title}`}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-ink">
        <div className="container-shell">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="section-kicker mb-5">Sinopse</p>
              </Reveal>
              <Reveal delay={0.08}>
                <h2 className="font-display text-4xl md:text-5xl tracking-[0.03em] text-paper mb-6">
                  Sobre a obra
                </h2>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="text-muted text-base md:text-lg leading-relaxed max-w-2xl">
                  {project.description}
                </p>
              </Reveal>

              <Reveal delay={0.18}>
                <div className="mt-10 flex flex-wrap gap-4">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    Ler obra <ArrowUpRight size={16} />
                  </a>
                  <Link to="/projetos" className="btn-outline">
                    Ver todos os projetos
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={0.1}>
                <div className="border border-white/6 bg-surface/30 p-7 md:p-8">
                  <p className="text-[11px] font-semibold tracking-[0.24em] text-cyan uppercase mb-6">
                    Ficha da obra
                  </p>
                  <dl className="space-y-4">
                    <div className="flex justify-between gap-6 pb-4 border-b border-white/6">
                      <dt className="text-sm text-muted">Título</dt>
                      <dd className="text-sm text-paper text-right">{project.title}</dd>
                    </div>
                    <div className="flex justify-between gap-6 pb-4 border-b border-white/6">
                      <dt className="text-sm text-muted">Autor</dt>
                      <dd className="text-sm text-paper text-right">{project.author}</dd>
                    </div>
                    <div className="flex justify-between gap-6 pb-4 border-b border-white/6">
                      <dt className="text-sm text-muted">Categoria</dt>
                      <dd className="text-sm text-paper text-right">{project.category}</dd>
                    </div>
                    <div className="flex justify-between gap-6 pb-4 border-b border-white/6">
                      <dt className="text-sm text-muted">Gêneros</dt>
                      <dd className="text-sm text-paper text-right">{project.genres.join(', ')}</dd>
                    </div>
                    {project.rating && (
                      <div className="flex justify-between gap-6 pb-4 border-b border-white/6">
                        <dt className="text-sm text-muted">Classificação</dt>
                        <dd className="text-sm text-paper text-right">{project.rating}</dd>
                      </div>
                    )}
                    <div className="flex justify-between gap-6">
                      <dt className="text-sm text-muted">Status</dt>
                      <dd className="text-sm text-neon text-right">{project.status}</dd>
                    </div>
                  </dl>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {project.gallery.length > 0 && (
        <section className="py-20 md:py-24 bg-[#0b0b16] border-y border-white/5">
          <div className="container-shell">
            <Reveal>
              <p className="section-kicker mb-5">Galeria</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="section-title mb-10">
                Artes do <span className="text-neon">projeto</span>
              </h2>
            </Reveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {project.gallery.map((img, i) => (
                <Reveal key={img + i} delay={i * 0.08}>
                  <div className="border border-white/6 bg-surface/30 overflow-hidden">
                    <img
                      src={img}
                      alt={`${project.title} - arte ${i + 1}`}
                      className="w-full h-auto object-cover"
                      loading="lazy"
                    />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {others.length > 0 && (
        <section className="py-20 md:py-24 bg-ink">
          <div className="container-shell">
            <Reveal>
              <p className="section-kicker mb-5">Mais projetos</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="section-title mb-10">
                Continue <span className="text-neon">explorando</span>
              </h2>
            </Reveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {others.map((p) => (
                <Reveal key={p.slug}>
                  <Link
                    to={`/projetos/${p.slug}`}
                    className="group block border border-white/6 bg-surface/30 overflow-hidden hover:border-neon/30 transition-colors"
                  >
                    <div className="grid grid-cols-[120px_1fr] sm:grid-cols-[160px_1fr] min-h-[200px]">
                      <div className="relative overflow-hidden">
                        <img
                          src={p.cover}
                          alt={`Capa de ${p.title}`}
                          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                          loading="lazy"
                        />
                      </div>
                      <div className="p-6 flex flex-col justify-center">
                        <p className="text-[10px] tracking-[0.18em] uppercase text-cyan mb-3">{p.category}</p>
                        <h3 className="font-display text-2xl md:text-3xl tracking-[0.03em] text-paper leading-[0.95] group-hover:text-neon transition-colors">
                          {p.title}
                        </h3>
                        <p className="text-sm text-muted mt-3">{p.author}</p>
                      </div>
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
