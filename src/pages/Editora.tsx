import { ArrowUpRight } from 'lucide-react'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'

export function Editora() {
  return (
    <>
      <PageHero
        kicker="A Editora"
        title="Quem somos"
        description="Um estúdio independente dedicado a criar mundos originais e histórias que conectam pessoas."
      />

      <section className="py-20 md:py-28 bg-ink">
        <div className="container-shell">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
            <div className="lg:col-span-5">
              <Reveal>
                <div className="relative">
                  <div className="absolute -top-4 -left-4 w-24 h-24 border-t border-l border-neon/50" />
                  <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b border-r border-cyan/40" />
                  <div className="relative border border-white/8 bg-surface overflow-hidden">
                    <img
                      src="assets/brand/editora-art.webp"
                      alt="Arte de apresentação da ODARK STUDIOS"
                      className="w-full h-auto object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080812]/50 via-transparent to-transparent" />
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7 lg:pt-4">
              <Reveal>
                <p className="section-kicker mb-5">ODARK STUDIOS</p>
              </Reveal>
              <Reveal delay={0.08}>
                <h2 className="section-title mb-8">
                  Criatividade sem <span className="text-neon">limites</span>
                </h2>
              </Reveal>
              <Reveal delay={0.14}>
                <div className="space-y-6 text-muted text-base md:text-lg leading-relaxed">
                  <p>
                    A <span className="text-paper">ODARK STUDIOS</span> é um estúdio
                    independente dedicado à criação e ao desenvolvimento de mangás,
                    animações, jogos e projetos tecnológicos.
                  </p>
                  <p>
                    Nosso objetivo é dar vida a ideias originais e construir universos
                    capazes de despertar a imaginação do público.
                  </p>
                  <p>
                    Acreditamos na criatividade independente, na liberdade artística e no
                    poder das histórias para conectar pessoas.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-px bg-white/6 border border-white/6">
                  {[
                    { name: 'Criativa', desc: 'Ideias originais que ganham vida.' },
                    { name: 'Independente', desc: 'Liberdade para criar sem limites.' },
                    { name: 'Cinematográfica', desc: 'Cada mundo com identidade própria.' },
                  ].map((v) => (
                    <div key={v.name} className="bg-ink p-6">
                      <p className="font-display text-xl tracking-[0.04em] text-paper mb-2">
                        {v.name}
                      </p>
                      <p className="text-sm text-muted leading-relaxed">{v.desc}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* KAKACOMICS */}
      <section className="py-20 md:py-28 bg-[#0b0b16] border-y border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_45%_60%_at_80%_50%,rgba(0,229,255,0.08),transparent_70%)]" />
        <div className="container-shell relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <Reveal>
                <p className="section-kicker mb-5">Nossa plataforma de mangás</p>
              </Reveal>
              <Reveal delay={0.08}>
                <h2 className="section-title mb-8">
                  KakaComics<span className="text-cyan">.</span>
                </h2>
              </Reveal>
              <Reveal delay={0.14}>
                <div className="space-y-5 text-muted text-base md:text-lg leading-relaxed mb-8">
                  <p>
                    O KakaComics é uma plataforma digital dedicada à publicação e leitura
                    de mangás, conectando nossas histórias aos leitores.
                  </p>
                  <p>
                    É através dele que buscamos dar visibilidade às nossas obras,
                    apresentar novos universos e compartilhar histórias criadas com
                    criatividade e dedicação.
                  </p>
                  <p>
                    O KakaComics representa uma parte importante da nossa jornada no
                    universo dos quadrinhos e da produção independente.
                  </p>
                </div>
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

            <Reveal delay={0.1}>
              <div className="relative">
                <div className="absolute -inset-3 border border-cyan/15" />
                <div className="relative bg-surface/50 border border-white/8 p-10 md:p-16 flex items-center justify-center min-h-[300px]">
                  <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-cyan/50 via-transparent to-transparent" />
                  <img
                    src="assets/kakacomics/art.webp"
                    alt="Arte do KakaComics"
                    className="max-w-full max-h-[340px] w-auto h-auto object-contain"
                    loading="lazy"
                  />
                </div>
                <p className="mt-4 text-[11px] tracking-[0.2em] uppercase text-muted text-center">
                  Plataforma digital de mangás
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* VALUES / MANIFESTO */}
      <section className="py-20 md:py-28 bg-ink">
        <div className="container-shell">
          <div className="max-w-4xl">
            <Reveal>
              <p className="section-kicker mb-5">Nossa visão</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="section-title mb-10">
                Histórias que vão <span className="text-neon">além</span>
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="text-muted text-base md:text-lg leading-relaxed mb-6">
                A ODARK STUDIOS nasce da vontade de criar universos originais com
                identidade própria. Cada projeto é construído com dedicação artística,
                visão cinematográfica e respeito ao público.
              </p>
              <p className="text-muted text-base md:text-lg leading-relaxed">
                Do mangá à tecnologia, nosso compromisso é transformar ideias em
                experiências que inspirem, emocionem e permaneçam na memória.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { n: '01', title: 'Mangás', text: 'Narrativas originais com arte e personalidade.' },
              { n: '02', title: 'Animações', text: 'Movimento e emoção com linguagem cinematográfica.' },
              { n: '03', title: 'Jogos', text: 'Mundos interativos que expandem nossas histórias.' },
              { n: '04', title: 'Tecnologia', text: 'Ferramentas e plataformas para conectar criadores e leitores.' },
            ].map((item, i) => (
              <Reveal key={item.n} delay={i * 0.06}>
                <div className="border border-white/6 bg-surface/30 p-7 h-full group hover:border-neon/30 transition-colors">
                  <p className="text-[11px] font-mono tracking-[0.2em] text-neon mb-5">{item.n}</p>
                  <h3 className="font-display text-2xl tracking-[0.04em] text-paper mb-3">{item.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
