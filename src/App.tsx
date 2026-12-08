import { HashRouter, Routes, Route } from 'react-router-dom'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { ScrollToTop } from './components/ScrollToTop'
import { Home } from './pages/Home'
import { Noticias } from './pages/Noticias'
import { NoticiaDetalhe } from './pages/NoticiaDetalhe'
import { Editora } from './pages/Editora'
import { Projetos } from './pages/Projetos'
import { ProjetoDetalhe } from './pages/ProjetoDetalhe'
import { Artes } from './pages/Artes'
import { Painel } from './pages/Painel'
import { Contato } from './pages/Contato'

function NotFound() {
  return (
    <section className="pt-32 pb-24 bg-ink min-h-[70vh]">
      <div className="container-shell">
        <p className="section-kicker mb-5">Erro 404</p>
        <h1 className="section-title mb-6">
          Página não <span className="text-neon">encontrada</span>
        </h1>
        <p className="text-muted mb-8 max-w-md">
          A página que você tentou acessar não existe ou foi movida.
        </p>
        <a href="#/" className="btn-primary">
          Voltar ao início
        </a>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <div className="min-h-screen bg-ink text-paper flex flex-col">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/noticias" element={<Noticias />} />
            <Route path="/noticias/:slug" element={<NoticiaDetalhe />} />
            <Route path="/editora" element={<Editora />} />
            <Route path="/projetos" element={<Projetos />} />
            <Route path="/projetos/:slug" element={<ProjetoDetalhe />} />
            <Route path="/artes" element={<Artes />} />
            <Route path="/painel" element={<Painel />} />
            <Route path="/contato" element={<Contato />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  )
}
