import { useEffect, useState } from 'react'
import { ExternalLink, Plus, Trash2, Image, LogOut, Lock, Settings, User } from 'lucide-react'
import { PageHero } from '../components/PageHero'
import { Reveal } from '../components/Reveal'
import { addArt, getEmbedUrl, loadArts, removeArt, type ArtItem } from '../data/arts'
import { isAdminLoggedIn, loginAdmin, logoutAdmin, setAdminPassword } from '../data/auth'

function InstagramEmbed({ item }: { item: ArtItem }) {
  const [loaded, setLoaded] = useState(false)
  return (
    <div className="relative bg-[#0c0c16] aspect-[4/5] overflow-hidden">
      {!loaded && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-muted">
          <div className="w-8 h-8 border-2 border-white/10 border-t-neon rounded-full animate-spin" />
          <span className="text-[11px] tracking-[0.16em] uppercase">Carregando arte...</span>
        </div>
      )}
      <iframe
        src={getEmbedUrl(item)}
        title={item.title}
        className="absolute inset-0 w-full h-full"
        loading="lazy"
        onLoad={() => setLoaded(true)}
        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
      />
    </div>
  )
}

export function Painel() {
  const [authed, setAuthed] = useState(false)
  const [pass, setPass] = useState('')
  const [loginError, setLoginError] = useState('')

  const [items, setItems] = useState<ArtItem[]>([])
  const [url, setUrl] = useState('')
  const [title, setTitle] = useState('')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const [newPass, setNewPass] = useState('')
  const [passNotice, setPassNotice] = useState('')

  useEffect(() => {
    setAuthed(isAdminLoggedIn())
    setItems(loadArts())
  }, [])

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    setLoginError('')
    if (loginAdmin(pass)) {
      setAuthed(true)
      setPass('')
    } else {
      setLoginError('Senha incorreta.')
    }
  }

  const handleLogout = () => {
    logoutAdmin()
    setAuthed(false)
  }

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setNotice('')
    const res = addArt(url, title)
    if (!res.ok) {
      setError(res.error)
      return
    }
    setItems((prev) => [res.item, ...prev])
    setUrl('')
    setTitle('')
    setNotice('Arte adicionada com sucesso!')
    window.setTimeout(() => setNotice(''), 2500)
  }

  const handleRemove = (id: string) => {
    if (!window.confirm('Remover esta arte da galeria?')) return
    setItems(removeArt(id))
  }

  const handleChangePass = (e: React.FormEvent) => {
    e.preventDefault()
    if (newPass.trim().length < 4) {
      setPassNotice('A senha deve ter pelo menos 4 caracteres.')
      return
    }
    setAdminPassword(newPass.trim())
    setNewPass('')
    setPassNotice('Senha atualizada.')
    window.setTimeout(() => setPassNotice(''), 2500)
  }

  if (!authed) {
    return (
      <>
        <PageHero
          kicker="Conta"
          title="Painel"
          description="Área restrita para administração do site."
        />
        <section className="py-20 md:py-28 bg-ink">
          <div className="container-shell">
            <div className="max-w-lg mx-auto">
              <Reveal>
                <div className="border border-white/8 bg-surface/30 p-8 md:p-10">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-12 border border-neon/30 bg-neon/10 flex items-center justify-center text-neon">
                      <Lock size={20} />
                    </div>
                    <div>
                      <p className="font-display text-2xl tracking-[0.04em] text-paper">Entrar no painel</p>
                      <p className="text-sm text-muted">Somente administradores.</p>
                    </div>
                  </div>
                  <form onSubmit={handleLogin} className="space-y-5">
                    <label className="block">
                      <span className="block text-[11px] font-semibold tracking-[0.18em] uppercase text-muted mb-2">
                        Senha de administrador
                      </span>
                      <input
                        type="password"
                        value={pass}
                        onChange={(e) => setPass(e.target.value)}
                        required
                        className="w-full bg-ink/60 border border-white/10 px-4 py-3.5 text-paper placeholder:text-muted/40 focus:border-neon/70 focus:outline-none transition-colors"
                        placeholder="Digite a senha"
                        autoComplete="current-password"
                      />
                    </label>
                    {loginError && <p className="text-sm text-[#FF6B8A]">{loginError}</p>}
                    <button type="submit" className="btn-primary w-full justify-center">
                      Entrar
                    </button>
                    <p className="text-xs text-muted/70 leading-relaxed">
                      Acesso restrito. Apenas quem tem permissão de administrador pode publicar artes.
                    </p>
                  </form>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </>
    )
  }

  return (
    <>
      <PageHero
        kicker="Conta"
        title="Painel"
        description="Gerencie as artes da galeria. Somente administradores têm acesso a esta área."
      />

      <section className="py-20 md:py-28 bg-ink">
        <div className="container-shell">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 pb-6 border-b border-white/6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 border border-neon/30 bg-neon/10 flex items-center justify-center text-neon">
                <User size={18} />
              </div>
              <div>
                <p className="text-sm text-paper font-medium">Administrador</p>
                <p className="text-[11px] tracking-[0.14em] uppercase text-muted">Sessão ativa</p>
              </div>
            </div>
            <button type="button" onClick={handleLogout} className="btn-outline self-start md:self-auto">
              <LogOut size={15} /> Sair
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 space-y-8">
              <Reveal>
                <div className="border border-white/8 bg-surface/30 p-7 md:p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <Plus size={18} className="text-neon" />
                    <h2 className="font-display text-2xl tracking-[0.04em] text-paper">Adicionar arte</h2>
                  </div>
                  <form onSubmit={handleAdd} className="space-y-5">
                    <label className="block">
                      <span className="block text-[11px] font-semibold tracking-[0.18em] uppercase text-muted mb-2">
                        Link do Instagram *
                      </span>
                      <input
                        type="url"
                        required
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        placeholder="https://www.instagram.com/p/..."
                        className="w-full bg-ink/60 border border-white/10 px-4 py-3.5 text-paper placeholder:text-muted/40 focus:border-neon/70 focus:outline-none transition-colors"
                      />
                    </label>
                    <label className="block">
                      <span className="block text-[11px] font-semibold tracking-[0.18em] uppercase text-muted mb-2">
                        Título (opcional)
                      </span>
                      <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Nome da arte"
                        className="w-full bg-ink/60 border border-white/10 px-4 py-3.5 text-paper placeholder:text-muted/40 focus:border-neon/70 focus:outline-none transition-colors"
                      />
                    </label>
                    {error && <p className="text-sm text-[#FF6B8A] leading-relaxed">{error}</p>}
                    {notice && <p className="text-sm text-cyan leading-relaxed">{notice}</p>}
                    <button type="submit" className="btn-primary w-full justify-center">
                      <Plus size={16} /> Publicar arte
                    </button>
                    <p className="text-xs text-muted/70 leading-relaxed">
                      Aceita posts e reels (/p/, /reel/). As artes salvas aparecem na página pública de Artes.
                    </p>
                  </form>
                </div>
              </Reveal>

              <Reveal delay={0.06}>
                <div className="border border-white/8 bg-surface/20 p-7 md:p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <Settings size={18} className="text-cyan" />
                    <h3 className="font-display text-xl tracking-[0.04em] text-paper">Configurações</h3>
                  </div>
                  <form onSubmit={handleChangePass} className="space-y-4">
                    <label className="block">
                      <span className="block text-[11px] font-semibold tracking-[0.18em] uppercase text-muted mb-2">
                        Nova senha do painel
                      </span>
                      <input
                        type="password"
                        value={newPass}
                        onChange={(e) => setNewPass(e.target.value)}
                        placeholder="Mínimo 4 caracteres"
                        className="w-full bg-ink/60 border border-white/10 px-4 py-3.5 text-paper placeholder:text-muted/40 focus:border-neon/70 focus:outline-none transition-colors"
                        autoComplete="new-password"
                      />
                    </label>
                    {passNotice && <p className="text-sm text-muted">{passNotice}</p>}
                    <button type="submit" className="btn-outline">Salvar senha</button>
                  </form>
                  <p className="text-xs text-muted/60 mt-4 leading-relaxed">
                    Senha padrão inicial: <span className="text-muted">odark2026</span> (altere após o primeiro acesso).
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal>
                <div className="flex items-center justify-between gap-4 mb-8 pb-6 border-b border-white/6">
                  <p className="text-sm text-muted">
                    <span className="text-paper font-semibold">{items.length}</span>{' '}
                    {items.length === 1 ? 'arte publicada' : 'artes publicadas'}
                  </p>
                  <p className="text-[11px] tracking-[0.2em] uppercase text-muted">Gerenciar galeria</p>
                </div>
              </Reveal>

              {items.length === 0 ? (
                <Reveal>
                  <div className="border border-white/8 bg-surface/20 p-10 md:p-14 text-center">
                    <div className="w-14 h-14 mx-auto mb-5 border border-white/10 bg-white/[0.03] flex items-center justify-center text-muted">
                      <Image size={24} />
                    </div>
                    <p className="font-display text-2xl md:text-3xl tracking-[0.04em] text-paper mb-3">
                      Nenhuma arte publicada
                    </p>
                    <p className="text-muted text-sm leading-relaxed max-w-md mx-auto">
                      Use o formulário ao lado para adicionar a primeira arte à galeria pública.
                    </p>
                  </div>
                </Reveal>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {items.map((item, i) => (
                    <Reveal key={item.id} delay={i * 0.04}>
                      <article className="border border-white/8 bg-surface/20 overflow-hidden">
                        <InstagramEmbed item={item} />
                        <div className="p-4 flex items-start justify-between gap-4">
                          <div className="min-w-0">
                            <p className="text-sm text-paper/90 font-medium truncate">{item.title}</p>
                            <p className="text-[11px] tracking-[0.12em] uppercase text-muted mt-1">{item.type === 'reel' ? 'Reel' : 'Post'}</p>
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            <a
                              href={item.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="w-9 h-9 inline-flex items-center justify-center text-muted hover:text-cyan hover:bg-white/[0.04] transition-colors"
                              aria-label="Abrir no Instagram"
                              title="Abrir no Instagram"
                            >
                              <ExternalLink size={16} />
                            </a>
                            <button
                              type="button"
                              onClick={() => handleRemove(item.id)}
                              className="w-9 h-9 inline-flex items-center justify-center text-muted hover:text-[#FF6B8A] hover:bg-white/[0.04] transition-colors"
                              aria-label="Remover arte"
                              title="Remover"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      </article>
                    </Reveal>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
