export type Project = {
  slug: string
  title: string
  author: string
  category: string
  genres: string[]
  rating?: string
  description: string
  cover: string
  banner?: string
  gallery: string[]
  url: string
  status: string
}

export const projects: Project[] = [
  {
    slug: 'lag-legal-chronicles-of-battlefield',
    title: 'LAG LEGAL: CHRONICLES OF BATTLEFIELD',
    author: 'Odark7',
    category: 'Mangá',
    genres: ['Ação', 'Aventura', 'Fantasia', 'Shounen'],
    description:
      'Em um mundo congelado pela guerra, Drak Yashimura busca vingança após seu dojo ser massacrado pelo inimigo. Com o apoio do prefeito, ele reúne uma equipe de elite para atravessar o campo de batalha e atacar o outro lado. Mas, nessa guerra, a vingança pode cobrar um preço muito maior do que Drak imagina.',
    cover: 'assets/projects/lag-legal/cover.webp',
    gallery: [
      'assets/projects/lag-legal/cover.webp',
      'assets/projects/lag-legal/promo-1.webp',
    ],
    url: 'https://karikari.app/obra/lag-legal-chronicles-of-battlefield',
    status: 'Em publicação',
  },
  {
    slug: 'minha-crush-e-uma-vampira',
    title: 'MINHA CRUSH É UMA VAMPIRA',
    author: 'Odark7',
    category: 'Mangá',
    genres: ['Romance', 'LGBTQIA+'],
    rating: '14 anos',
    description:
      'Kaka é uma garota tímida que encontra nos livros seu refúgio favorito. Sua vida tranquila começa a mudar quando conhece Mev, uma garota espontânea, descolada e completamente diferente dela. Entre novas amizades, sentimentos e descobertas, Kaka começa a perceber que Mev esconde algo muito maior do que aparenta. Uma história que mistura romance, representatividade e mistério sobrenatural.',
    cover: 'assets/projects/minha-crush-vampira/cover.webp',
    gallery: [
      'assets/projects/minha-crush-vampira/cover.webp',
      'assets/projects/minha-crush-vampira/promo-1.webp',
    ],
    url: 'https://karikari.app/obra/minha-crush-e-uma-vampira',
    status: 'Em publicação',
  },
]

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug)
}
