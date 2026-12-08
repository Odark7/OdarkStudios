import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import type { Project } from '../data/projects'

export function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  return (
    <article
      className={`group relative bg-surface border border-white/6 overflow-hidden flex flex-col ${
        featured ? 'md:flex-row' : ''
      }`}
    >
      <Link
        to={`/projetos/${project.slug}`}
        className={`relative overflow-hidden bg-[#0c0c16] block ${
          featured ? 'md:w-[46%] min-h-[340px] md:min-h-[520px]' : 'aspect-[3/4.2]'
        }`}
        aria-label={`Ver projeto ${project.title}`}
      >
        <img
          src={project.cover}
          alt={`Capa de ${project.title}`}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080812] via-[#080812]/10 to-transparent opacity-80" />
        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
          <span className="px-3 py-1.5 bg-[#080812]/75 backdrop-blur-sm border border-white/10 text-[10px] font-bold tracking-[0.18em] uppercase text-paper">
            {project.category}
          </span>
          <span className="px-3 py-1.5 bg-neon/90 text-[10px] font-bold tracking-[0.18em] uppercase text-white">
            {project.status}
          </span>
        </div>
      </Link>

      <div className={`p-6 md:p-8 flex flex-col ${featured ? 'md:w-[54%] md:p-10 lg:p-12 justify-center' : ''}`}>
        <div className="flex flex-wrap gap-x-3 gap-y-1 mb-4">
          {project.genres.map((g) => (
            <span key={g} className="text-[11px] tracking-[0.14em] uppercase text-cyan">
              {g}
            </span>
          ))}
        </div>
        <h3
          className={`font-display tracking-[0.03em] text-paper leading-[0.95] mb-4 ${
            featured ? 'text-4xl md:text-5xl lg:text-6xl' : 'text-3xl md:text-4xl'
          }`}
        >
          <Link to={`/projetos/${project.slug}`} className="hover:text-neon transition-colors">
            {project.title}
          </Link>
        </h3>
        <p className="text-sm text-muted mb-1">
          <span className="text-paper/60">Autor:</span> {project.author}
        </p>
        {project.rating && (
          <p className="text-sm text-muted mb-4">
            <span className="text-paper/60">Classificação:</span> {project.rating}
          </p>
        )}
        <p className={`text-muted leading-relaxed ${featured ? 'text-base mt-4 mb-8' : 'text-sm mt-4 mb-6 line-clamp-3'}`}>
          {project.description}
        </p>

        <div className="mt-auto flex flex-wrap gap-3">
          <Link to={`/projetos/${project.slug}`} className="btn-primary">
            Conhecer projeto
          </Link>
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            Ler obra <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </article>
  )
}
