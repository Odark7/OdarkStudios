import { Link } from 'react-router-dom'
import { ArrowUpRight, Mail } from 'lucide-react'

const nav = [
  { label: 'Início', to: '/' },
  { label: 'Notícias', to: '/noticias' },
  { label: 'A Editora', to: '/editora' },
  { label: 'Projetos', to: '/projetos' },
  { label: 'Artes', to: '/artes' },
  { label: 'Contato', to: '/contato' },
]

export function Footer() {
  return (
    <footer className="bg-[#05050d] border-t border-white/6 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon/60 to-transparent" />
      <div className="container-shell py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          <div className="md:col-span-5">
            <Link to="/" className="inline-flex items-center gap-3 mb-6 group">
              <img
                src="assets/brand/crown.webp"
                alt="Coroa ODARK STUDIOS"
                className="h-11 md:h-12 w-auto object-contain"
                loading="lazy"
                width={1600}
                height={1600}
              />
              <span className="font-display text-3xl tracking-[0.08em] text-paper mt-1">
                ODARK <span className="text-neon">STUDIOS</span>
              </span>
            </Link>
            <p className="font-display text-2xl md:text-3xl tracking-[0.06em] text-paper/90 leading-none mb-5">
              CRIANDO MUNDOS ALÉM DA IMAGINAÇÃO.
            </p>
            <p className="text-muted text-sm leading-relaxed max-w-sm">
              Estúdio independente dedicado à criação de mangás, animações, jogos e tecnologia.
            </p>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <p className="text-[11px] font-semibold tracking-[0.24em] text-cyan uppercase mb-5">
              Navegação
            </p>
            <ul className="space-y-3">
              {nav.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-muted hover:text-paper transition-colors inline-flex items-center gap-2 group"
                  >
                    <span className="w-0 group-hover:w-3 h-px bg-neon transition-all duration-200" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-[11px] font-semibold tracking-[0.24em] text-cyan uppercase mb-5">
              Contato
            </p>
            <a
              href="mailto:thebestmangaka31@gmail.com"
              className="inline-flex items-start gap-3 text-sm text-muted hover:text-paper transition-colors group break-all"
            >
              <Mail size={16} className="mt-0.5 text-neon shrink-0" />
              <span>thebestmangaka31@gmail.com</span>
            </a>

            <div className="mt-8">
              <p className="text-[11px] font-semibold tracking-[0.24em] text-cyan uppercase mb-4">
                Plataforma
              </p>
              <a
                href="https://www.kakacomics.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-muted hover:text-paper transition-colors group"
              >
                <span>KakaComics</span>
                <ArrowUpRight size={14} className="text-neon group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>

            <div className="mt-8">
              <p className="text-[11px] font-semibold tracking-[0.24em] text-cyan uppercase mb-4">
                Apoie o estúdio
              </p>
              <a
                href="https://apoia.se/odarkstudios"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-muted hover:text-paper transition-colors group"
              >
                <span>Apoia.se</span>
                <ArrowUpRight size={14} className="text-neon group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>

            <div className="mt-8">
              <p className="text-[11px] font-semibold tracking-[0.24em] text-cyan uppercase mb-4">
                Comissões
              </p>
              <a
                href="https://www.instagram.com/odarkmangaka/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-muted hover:text-paper transition-colors group"
              >
                <span>Instagram</span>
                <ArrowUpRight size={14} className="text-neon group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-xs text-muted/80 tracking-wide">
            © {new Date().getFullYear()} ODARK STUDIOS. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 text-[10px] tracking-[0.2em] text-muted/60 uppercase">
              <span className="inline-block w-2 h-2 bg-neon/70" style={{ imageRendering: 'pixelated' }} />
              <span>Mangás</span>
              <span className="text-white/15">/</span>
              <span>Animações</span>
              <span className="text-white/15">/</span>
              <span>Jogos</span>
              <span className="text-white/15">/</span>
              <span>Tecnologia</span>
            </div>
            <Link to="/painel" className="text-[10px] tracking-[0.16em] uppercase text-muted/40 hover:text-muted transition-colors">
              Painel
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
