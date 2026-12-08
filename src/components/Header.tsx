import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

type NavItem =
  | { label: string; to: string; external?: false }
  | { label: string; href: string; external: true }

const navItems: NavItem[] = [
  { label: 'INÍCIO', to: '/' },
  { label: 'NOTÍCIAS', to: '/noticias' },
  { label: 'A EDITORA', to: '/editora' },
  { label: 'PROJETOS', to: '/projetos' },
  { label: 'ARTES', to: '/artes' },
  { label: 'COMISSÕES', href: 'https://www.instagram.com/odarkmangaka/', external: true },
  { label: 'CONTATO', to: '/contato' },
  { label: 'APOIE', href: 'https://apoia.se/odarkstudios', external: true },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [open])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'bg-[#080812]/92 backdrop-blur-md border-b border-white/5'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="container-shell flex items-center justify-between h-[78px] md:h-[88px]">
        <Link
          to="/"
          className="flex items-center gap-3 relative z-10 shrink-0"
          aria-label="ODARK STUDIOS - Início"
        >
          <img
            src="assets/brand/crown.webp"
            alt="Coroa ODARK STUDIOS"
            className="h-10 md:h-12 w-auto object-contain"
            width={1600}
            height={1600}
          />
          <span className="hidden sm:block font-display text-[1.7rem] md:text-[2rem] tracking-[0.08em] leading-none text-paper mt-1">
            ODARK <span className="text-neon">STUDIOS</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8" aria-label="Navegação principal">
          {navItems.map((item) =>
            item.external ? (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="nav-link relative text-[12px] font-semibold tracking-[0.22em] transition-colors duration-200 py-2 text-muted hover:text-paper"
              >
                {item.label}
              </a>
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `nav-link relative text-[12px] font-semibold tracking-[0.22em] transition-colors duration-200 py-2 ${
                    isActive ? 'text-paper' : 'text-muted hover:text-paper'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    <span
                      className={`absolute left-0 -bottom-0.5 h-px bg-neon transition-all duration-300 ${
                        isActive ? 'w-full' : 'w-0'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ),
          )}
        </nav>

        <button
          type="button"
          className="lg:hidden relative z-10 inline-flex items-center justify-center w-11 h-11 text-paper border border-white/10 bg-white/[0.03]"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-t border-white/5 bg-[#080812]/98 backdrop-blur-md"
          >
            <nav className="container-shell py-6 flex flex-col" aria-label="Navegação móvel">
              {navItems.map((item, i) =>
                item.external ? (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-4 text-[13px] font-semibold tracking-[0.22em] border-b border-white/5 last:border-b-0 flex items-center justify-between text-paper/85 hover:text-neon transition-colors"
                  >
                    <span>{item.label}</span>
                    <span className="text-[10px] text-muted font-mono">0{i + 1}</span>
                  </a>
                ) : (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `py-4 text-[13px] font-semibold tracking-[0.22em] border-b border-white/5 last:border-b-0 flex items-center justify-between ${
                        isActive ? 'text-neon' : 'text-paper/85'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                    <span className="text-[10px] text-muted font-mono">0{i + 1}</span>
                  </NavLink>
                ),
              )}
              <div className="pt-6">
                <a
                  href="mailto:thebestmangaka31@gmail.com"
                  className="text-[12px] tracking-[0.08em] text-muted hover:text-cyan transition-colors"
                >
                  thebestmangaka31@gmail.com
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
