import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { projects } from '../data/projects'
import { newsItems } from '../data/news'
import { ProjectCard } from '../components/ProjectCard'
import { NewsCard } from '../components/NewsCard'
import { Reveal } from '../components/Reveal'

export function Home() {
  const reduce = useReducedMotion()
  const latest = newsItems.slice(0, 3)

  return (
    <>
      {/* HERO */}
      <section className="relative min-h-[100svh] flex items-end overflow-hidden bg-ink">
        <div className="absolute inset-0">
          <img
            src="assets/brand/banner-home.webp"
            alt="Arte de destaque da ODARK STUDIOS"
            className="w-full h-full object-cover object-[center_30%]"
            fetchPriority="high"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#080812] via-[#080812]/75 to-[#080812]/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080812] via-[#080812]/25 to-[#080812]/30" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_70%_40%,rgba(168,85,247,0.22),transparent_70%)]" />
        </div>
        {/* decorative grid */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(0,229,255,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,255,0.35) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
            maskImage: 'radial-gradient(ellipse 60% 70% at 60% 50%, black 20%, transparent 100%)',
          }}
        />

        <div className="container-shell relative pt-32 pb-20 md:pb-24">
          <div className="max-w-[980px]">
            <motion.p
              initial={reduce ? undefined : { opacity: 0, y: 20 }}
              animate={reduce ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="section-kicker mb-6"
            >
              Estúdio independente de entretenimento
            </motion.p>

            <motion.h1
              initial={reduce ? undefined : { opacity: 0, y: 30 }}
              animate={reduce ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="display-title text-paper"
            >
              <span className="block">ODARK</span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-neon via-[#C084FC] to-cyan">
                STUDIOS
              </span>
            </motion.h1>

            <motion.p
              initial={reduce ? undefined : { opacity: 0, y: 20 }}
              animate={reduce ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 font-display text-2xl sm:text-3xl md:text-4xl tracking-[0.08em] text-paper/90"
            >
              CRIANDO MUNDOS ALÉM DA IMAGINAÇÃO.
            </motion.p>

            <motion.p
              initial={reduce ? undefined : { opacity: 0, y: 20 }}
              animate={reduce ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 text-muted text-base md:text-lg leading-relaxed max-w-xl"
            >
              Mangás, animações, jogos e tecnologia. Histórias originais criadas
              para despertar a imaginação.
            </motion.p>

            <motion.div
              initial={reduce ? undefined : { opacity: 0, y: 20 }}
              animate={reduce ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <Link to="/projetos" className="btn-primary">
                Explorar projetos <ArrowRight size={16} />
              </Link>
              <Link to="/editora" className="btn-outline">
                Conheça o estúdio
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={reduce ? undefined : { opacity: 0 }}
            animate={reduce ? undefined : { opacity: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
            className="absolute right-6 md:right-0 bottom-8 md:bottom-10 hidden sm:flex flex-col items-center gap-3 text-muted/70"
          >
            <span className="text-[10px] tracking-[0.3em] uppercase [writing-mode:vertical-lr] rotate-180">
              Role
            </span>
            <motion.span
              animate={reduce ? undefined : { y: [0, 6, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ChevronDown size={16} />
            </motion.span>
          </motion.div>
        </div>

        {/* bottom strip */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-neon/0 via-neon/60 to-cyan/0" />
      </section>

      {/* INTRO */}
      <section className="py-20 md:py-28 bg-ink relative">
        <div className="container-shell">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="section-kicker mb-5">A Editora</p>
              </Reveal>
              <Reveal delay={0.08}>
                <h2 className="section-title max-w-[820px]">
                  Mundos originais.
                  <span className="block text-neon">Identidade própria.</span>
                </h2>
              </Reveal>
            </div>
            <div className="lg:col-span-5">
              <Reveal delay={0.16}>
                <p className="text-muted leading-relaxed text-base md:text-lg mb-6">
                  A ODARK STUDIOS é um estúdio independente dedicado à criação e ao
                  desenvolvimento de mangás, animações, jogos e projetos tecnológicos.
                  Acreditamos na criatividade independente, na liberdade artística e no
                  poder das histórias para conectar pessoas.
                </p>
                <Link
                  to="/editora"
                  className="inline-flex items-center gap-2 text-[12px] font-bold tracking-[0.18em] uppercase text-paper hover:text-cyan transition-colors group"
                >
                  Sobre o estúdio
                  <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </Reveal>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-px bg-white/6 border border-white/6">
            {[
              { label: 'Mangás', value: 'Histórias originais' },
              { label: 'Animações', value: 'Visão cinematográfica' },
              { label: 'Jogos', value: 'Mundos interativos' },
              { label: 'Tecnologia', value: 'Experiências digitais' },
            ].map((item, i) => (
              <Reveal key={item.label} delay={i * 0.06} className="bg-ink">
                <div className="p-6 md:p-8 h-full">
                  <p className="font-display text-2xl md:text-3xl text-paper tracking-[0.04em] mb-2">
                    {item.label}
                  </p>
                  <p className="text-sm text-muted">{item.value}</p>
                  <div className="mt-5 w-6 h-1 bg-neon/70" style={{ imageRendering: 'pixelated' }} />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="py-20 md:py-28 bg-[#0b0b16] border-y border-white/5">
        <div className="container-shell">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <Reveal>
                <p className="section-kicker mb-5">Projetos</p>
              </Reveal>
              <Reveal delay={0.08}>
                <h2 className="section-title">
                  Nossas <span className="text-neon">obras</span>
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.12}>
              <Link
                to="/projetos"
                className="inline-flex items-center gap-2 text-[12px] font-bold tracking-[0.18em] uppercase text-muted hover:text-paper transition-colors group"
              >
                Ver todos os projetos
                <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </Reveal>
          </div>

          <div className="space-y-8">
            {projects.map((project, i) => (
              <Reveal key={project.slug} delay={i * 0.1}>
                <ProjectCard project={project} featured />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* KAKACOMICS BANNER */}
      <section className="relative py-20 md:py-28 overflow-hidden bg-ink">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_80%_at_15%_50%,rgba(0,229,255,0.12),transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_60%_at_85%_40%,rgba(168,85,247,0.14),transparent_70%)]" />
        <div className="container-shell relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <Reveal>
              <div className="relative">
                <div className="absolute -inset-4 border border-white/5 -z-0" />
                <div className="relative bg-surface/60 border border-white/8 p-10 md:p-14 flex items-center justify-center min-h-[280px]">
                  <img
                    src="assets/kakacomics/art.webp"
                    alt="KakaComics"
                    className="max-w-full max-h-[320px] w-auto h-auto object-contain"
                    loading="lazy"
                  />
                </div>
              </div>
            </Reveal>
            <div>
              <Reveal>
                <p className="section-kicker mb-5">Nossa plataforma</p>
              </Reveal>
              <Reveal delay={0.08}>
                <h2 className="section-title mb-6">
                  KakaComics<span className="text-cyan">.</span>
                </h2>
              </Reveal>
              <Reveal delay={0.14}>
                <p className="text-muted leading-relaxed text-base md:text-lg mb-4">
                  O KakaComics é uma plataforma digital dedicada à publicação e leitura
                  de mangás, conectando nossas histórias aos leitores.
                </p>
                <p className="text-muted leading-relaxed text-base md:text-lg mb-8">
                  É através dele que damos visibilidade às nossas obras, apresentamos
                  novos universos e compartilhamos histórias criadas com criatividade e
                  dedicação.
                </p>
                <a
                  href="https://www.kakacomics.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  Visitar KakaComics <ArrowUpRight size={16} />
                </a>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* NEWS */}
      <section className="py-20 md:py-28 bg-[#0b0b16] border-t border-white/5">
        <div className="container-shell">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <Reveal>
                <p className="section-kicker mb-5">Notícias</p>
              </Reveal>
              <Reveal delay={0.08}>
                <h2 className="section-title">
                  Últimas <span className="text-neon">novidades</span>
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.12}>
              <Link
                to="/noticias"
                className="inline-flex items-center gap-2 text-[12px] font-bold tracking-[0.18em] uppercase text-muted hover:text-paper transition-colors group"
              >
                Ver todas as notícias
                <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {latest.map((item, i) => (
              <Reveal key={item.slug} delay={i * 0.08}>
                <NewsCard item={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 bg-ink relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_120%,rgba(168,85,247,0.25),transparent_70%)]" />
        <div className="container-shell relative">
          <div className="border border-white/8 bg-surface/30 p-8 md:p-14 lg:p-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
            <div>
              <Reveal>
                <p className="section-kicker mb-5">Contato</p>
              </Reveal>
              <Reveal delay={0.08}>
                <h2 className="section-title max-w-[700px]">
                  Vamos criar algo <span className="text-neon">extraordinário</span>
                </h2>
              </Reveal>
              <Reveal delay={0.14}>
                <p className="mt-5 text-muted text-base md:text-lg max-w-xl leading-relaxed">
                  Acompanhe a ODARK STUDIOS, conheça nossos projetos e entre em contato.
                </p>
              </Reveal>
            </div>
            <Reveal delay={0.18} className="shrink-0">
              <Link to="/contato" className="btn-primary">
                Fale com a gente <ArrowRight size={16} />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
