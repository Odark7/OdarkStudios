import { Reveal } from './Reveal'

type Props = {
  kicker: string
  title: string
  description?: string
  backgroundImage?: string
  backgroundPosition?: string
}

export function PageHero({
  kicker,
  title,
  description,
  backgroundImage = 'assets/brand/banner-home.webp',
  backgroundPosition = 'center 30%',
}: Props) {
  return (
    <section className="page-hero min-h-[52vh] md:min-h-[60vh] flex items-end">
      {backgroundImage && (
        <div className="absolute inset-0" aria-hidden="true">
          <img
            src={backgroundImage}
            alt=""
            className="w-full h-full object-cover"
            style={{ objectPosition: backgroundPosition }}
            loading="eager"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#080812] via-[#080812]/82 to-[#080812]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080812] via-[#080812]/35 to-[#080812]/45" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_75%_35%,rgba(168,85,247,0.22),transparent_70%)]" />
        </div>
      )}
      <div className="page-hero-grid" aria-hidden="true" />
      <div className="container-shell relative pb-4 md:pb-8">
        <Reveal>
          <p className="section-kicker mb-5">{kicker}</p>
        </Reveal>
        <Reveal delay={0.08}>
          <h1 className="display-title max-w-[1100px]">
            {title}
            <span className="text-neon">.</span>
          </h1>
        </Reveal>
        {description && (
          <Reveal delay={0.16}>
            <p className="mt-7 text-paper/75 text-base md:text-lg leading-relaxed max-w-2xl">
              {description}
            </p>
          </Reveal>
        )}
      </div>
    </section>
  )
}
