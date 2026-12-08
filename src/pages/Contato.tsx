import { useState } from 'react'
import { Mail, Send, ArrowUpRight, Copy, Check } from 'lucide-react'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'

const EMAIL = 'thebestmangaka31@gmail.com'

export function Contato() {
  const [name, setName] = useState('')
  const [from, setFrom] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [copied, setCopied] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const finalSubject = subject.trim() || `Contato pelo site - ${name.trim() || 'ODARK STUDIOS'}`
    const body = [
      name.trim() ? `Nome: ${name.trim()}` : '',
      from.trim() ? `E-mail: ${from.trim()}` : '',
      '',
      message.trim(),
    ]
      .filter(Boolean)
      .join('\n')

    const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(finalSubject)}&body=${encodeURIComponent(body)}`
    window.location.href = mailto
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // fallback: select via prompt-less manual copy hint
      const ta = document.createElement('textarea')
      ta.value = EMAIL
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    }
  }

  return (
    <>
      <PageHero
        kicker="Contato"
        title="Fale com a gente"
        description="Quer acompanhar nossos projetos, tirar dúvidas ou entrar em contato com a ODARK STUDIOS? Este é o canal oficial."
      />

      <section className="py-20 md:py-28 bg-ink">
        <div className="container-shell">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="section-kicker mb-5">Canal oficial</p>
              </Reveal>
              <Reveal delay={0.08}>
                <h2 className="section-title mb-6">
                  Vamos <span className="text-neon">conversar</span>
                </h2>
              </Reveal>
              <Reveal delay={0.14}>
                <p className="text-muted leading-relaxed mb-10 max-w-md">
                  Para parcerias, dúvidas, informações sobre projetos ou mensagens para
                  o estúdio, utilize nosso e-mail oficial.
                </p>
              </Reveal>

              <Reveal delay={0.18}>
                <div className="border border-white/8 bg-surface/30 p-7 md:p-8">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 border border-neon/30 bg-neon/10 flex items-center justify-center shrink-0">
                      <Mail size={20} className="text-neon" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold tracking-[0.22em] text-cyan uppercase mb-2">
                        E-mail oficial
                      </p>
                      <a
                        href={`mailto:${EMAIL}`}
                        className="text-paper hover:text-neon transition-colors break-all text-base md:text-lg"
                      >
                        {EMAIL}
                      </a>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <a href={`mailto:${EMAIL}`} className="btn-primary">
                      Enviar e-mail <Send size={15} />
                    </a>
                    <button type="button" onClick={copyEmail} className="btn-outline">
                      {copied ? <Check size={15} /> : <Copy size={15} />}
                      {copied ? 'Copiado!' : 'Copiar e-mail'}
                    </button>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.24}>
                <div className="mt-8 border border-white/6 p-7">
                  <p className="text-[11px] font-semibold tracking-[0.22em] text-muted uppercase mb-4">
                    KakaComics
                  </p>
                  <p className="text-sm text-muted leading-relaxed mb-4">
                    Acompanhe também nossa plataforma de mangás.
                  </p>
                  <a
                    href="https://www.kakacomics.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[12px] font-bold tracking-[0.16em] uppercase text-paper hover:text-cyan transition-colors"
                  >
                    Visitar KakaComics <ArrowUpRight size={14} />
                  </a>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal delay={0.1}>
                <div className="border border-white/8 bg-[#0d0d18] p-7 md:p-10">
                  <div className="flex items-start justify-between gap-6 mb-8">
                    <div>
                      <p className="text-[11px] font-semibold tracking-[0.22em] text-cyan uppercase mb-3">
                        Mensagem
                      </p>
                      <h3 className="font-display text-3xl md:text-4xl tracking-[0.03em] text-paper">
                        Envie sua mensagem
                      </h3>
                    </div>
                    <span className="hidden sm:inline-block text-[10px] tracking-[0.18em] uppercase text-muted/70 border border-white/10 px-3 py-2">
                      Canal direto
                    </span>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <label className="block">
                        <span className="block text-[11px] font-semibold tracking-[0.18em] uppercase text-muted mb-2">
                          Nome
                        </span>
                        <input
                          type="text"
                          name="name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          autoComplete="name"
                          className="w-full bg-ink/60 border border-white/10 px-4 py-3.5 text-paper placeholder:text-muted/40 focus:border-neon/70 focus:outline-none transition-colors"
                          placeholder="Seu nome"
                        />
                      </label>
                      <label className="block">
                        <span className="block text-[11px] font-semibold tracking-[0.18em] uppercase text-muted mb-2">
                          Seu e-mail
                        </span>
                        <input
                          type="email"
                          name="email"
                          value={from}
                          onChange={(e) => setFrom(e.target.value)}
                          autoComplete="email"
                          className="w-full bg-ink/60 border border-white/10 px-4 py-3.5 text-paper placeholder:text-muted/40 focus:border-neon/70 focus:outline-none transition-colors"
                          placeholder="voce@exemplo.com"
                        />
                      </label>
                    </div>

                    <label className="block">
                      <span className="block text-[11px] font-semibold tracking-[0.18em] uppercase text-muted mb-2">
                        Assunto
                      </span>
                      <input
                        type="text"
                        name="subject"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full bg-ink/60 border border-white/10 px-4 py-3.5 text-paper placeholder:text-muted/40 focus:border-neon/70 focus:outline-none transition-colors"
                        placeholder="Sobre o que você quer falar?"
                      />
                    </label>

                    <label className="block">
                      <span className="block text-[11px] font-semibold tracking-[0.18em] uppercase text-muted mb-2">
                        Mensagem
                      </span>
                      <textarea
                        name="message"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        required
                        rows={7}
                        className="w-full bg-ink/60 border border-white/10 px-4 py-3.5 text-paper placeholder:text-muted/40 focus:border-neon/70 focus:outline-none transition-colors resize-y min-h-[160px]"
                        placeholder="Escreva sua mensagem..."
                      />
                    </label>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                      <p className="text-xs text-muted leading-relaxed max-w-sm">
                        Ao enviar, seu aplicativo de e-mail será aberto com a mensagem
                        pronta para o endereço oficial da ODARK STUDIOS.
                      </p>
                      <button type="submit" className="btn-primary self-start sm:self-auto">
                        Enviar e-mail <Send size={15} />
                      </button>
                    </div>
                  </form>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
