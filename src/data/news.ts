export type NewsItem = {
  slug: string
  title: string
  date: string
  dateLabel: string
  category: string
  excerpt: string
  image: string
  body: string[]
  link?: { label: string; href: string }
}

export const newsItems: NewsItem[] = [
  {
    slug: 'lag-legal-chronicles-of-battlefield',
    title: 'LAG LEGAL: CHRONICLES OF BATTLEFIELD chega ao universo ODARK',
    date: '2026-04-10',
    dateLabel: '10 ABR 2026',
    category: 'Lançamento',
    excerpt:
      'Conheça a obra de ação, aventura e fantasia criada por Odark7. Em um mundo congelado pela guerra, Drak Yashimura busca vingança e enfrenta escolhas que podem mudar tudo.',
    image: 'assets/news/news-1.webp',
    body: [
      'LAG LEGAL: CHRONICLES OF BATTLEFIELD é um mangá de ação, aventura, fantasia e shounen criado por Odark7.',
      'Em um mundo congelado pela guerra, Drak Yashimura busca vingança após seu dojo ser massacrado pelo inimigo. Com o apoio do prefeito, ele reúne uma equipe de elite para atravessar o campo de batalha e atacar o outro lado. Mas, nessa guerra, a vingança pode cobrar um preço muito maior do que Drak imagina.',
      'A obra faz parte do catálogo da ODARK STUDIOS e pode ser lida na plataforma parceira.',
    ],
    link: {
      label: 'LER OBRA',
      href: 'https://karikari.app/obra/lag-legal-chronicles-of-battlefield',
    },
  },
  {
    slug: 'minha-crush-e-uma-vampira',
    title: 'MINHA CRUSH É UMA VAMPIRA: romance, representatividade e mistério',
    date: '2026-03-22',
    dateLabel: '22 MAR 2026',
    category: 'Lançamento',
    excerpt:
      'Uma história que mistura romance, representatividade e mistério sobrenatural. Acompanhe Kaka e Mev em uma jornada de descobertas, sentimentos e segredos.',
    image: 'assets/news/news-2.webp',
    body: [
      'MINHA CRUSH É UMA VAMPIRA é um mangá de romance e LGBTQIA+ criado por Odark7, com classificação indicativa de 14 anos.',
      'Kaka é uma garota tímida que encontra nos livros seu refúgio favorito. Sua vida tranquila começa a mudar quando conhece Mev, uma garota espontânea, descolada e completamente diferente dela. Entre novas amizades, sentimentos e descobertas, Kaka começa a perceber que Mev esconde algo muito maior do que aparenta.',
      'A obra reforça o compromisso da ODARK STUDIOS com histórias originais, criativas e capazes de conectar pessoas.',
    ],
    link: {
      label: 'LER OBRA',
      href: 'https://karikari.app/obra/minha-crush-e-uma-vampira',
    },
  },
  {
    slug: 'kakacomics-plataforma-de-mangas',
    title: 'KakaComics: a plataforma que conecta nossas histórias aos leitores',
    date: '2026-02-15',
    dateLabel: '15 FEV 2026',
    category: 'Plataforma',
    excerpt:
      'O KakaComics é a plataforma digital dedicada à publicação e leitura de mangás da ODARK STUDIOS, criada para dar visibilidade às nossas obras e apresentar novos universos.',
    image: 'assets/news/news-3.webp',
    body: [
      'O KakaComics é uma plataforma digital dedicada à publicação e leitura de mangás, conectando nossas histórias aos leitores.',
      'É através dele que buscamos dar visibilidade às nossas obras, apresentar novos universos e compartilhar histórias criadas com criatividade e dedicação.',
      'O KakaComics representa uma parte importante da nossa jornada no universo dos quadrinhos e da produção independente.',
    ],
    link: {
      label: 'VISITAR KAKACOMICS',
      href: 'https://www.kakacomics.com/',
    },
  },
]

export function getNewsBySlug(slug: string) {
  return newsItems.find((n) => n.slug === slug)
}
