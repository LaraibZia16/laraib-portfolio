import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { Container } from '../components/Container';
import { portfolioData } from '../data/portfolio';
import { hasValidUrl } from '../utils/portfolioHelpers';

export function HeroSection() {
  const { identity, projects, contact } = portfolioData;
  const hasGithub = hasValidUrl(contact.githubUrl);

  return (
    <section
      id="home"
      className="scroll-mt-20 bg-[#24152F] text-white pt-10 pb-12 sm:pt-12 sm:pb-14 lg:pt-14 lg:pb-14 border-b border-[#B9A0DC]/15"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Primary Typography-Led Column */}
          <div className="lg:col-span-7">
            <div data-animate="hero">
              <p className="font-display text-2xl sm:text-[1.75rem] font-semibold tracking-tight text-white">
                {identity.name}
              </p>
              <p className="mt-1 text-xs sm:text-sm font-semibold tracking-[0.08em] uppercase text-[#B9A0DC]">
                {identity.title}
              </p>
            </div>

            <h1
              data-animate="hero"
              className="mt-4 font-display text-[2.2rem] sm:text-[2.9rem] lg:text-[3.45rem] font-semibold leading-[1.08] tracking-[-0.02em] text-white text-balance max-w-2xl"
            >
              {identity.headline}
            </h1>

            <p
              data-animate="hero"
              className="mt-4 text-[15px] sm:text-base leading-[1.68] text-[#EDE7F6] max-w-[58ch]"
            >
              {identity.introduction}
            </p>

            <div
              data-animate="hero"
              className="mt-5 pt-4 border-t border-[#B9A0DC]/20 max-w-[58ch]"
            >
              <p className="text-sm font-medium text-[#B9A0DC]">
                {identity.availability}
              </p>
            </div>

            <div
              data-animate="hero"
              className="mt-6 flex flex-wrap items-center gap-4"
            >
              <a
                href={identity.primaryCtaHref}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#B9A0DC] px-6 py-2.5 text-sm font-semibold text-[#24152F] hover:bg-[#CEBBE8] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>{identity.primaryCtaLabel}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              {hasGithub ? (
                <a
                  href={contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-[#B9A0DC]/45 px-6 py-2.5 text-sm font-semibold text-white hover:border-[#B9A0DC] hover:text-[#B9A0DC] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B9A0DC]"
                >
                  <span>{identity.secondaryCtaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </div>

          {/* Right Editorial Rectangular Portrait Frame */}
          <div
            data-animate="hero"
            className="lg:col-span-5 flex justify-start lg:justify-end"
          >
            <figure className="w-full max-w-[330px] sm:max-w-[360px] lg:max-w-[380px] bg-[#2E1C3B] border border-[#B9A0DC]/25 rounded-sm p-2.5">
              <div className="aspect-square w-full overflow-hidden rounded-[2px] bg-[#24152F]">
                <picture>
                  <source srcSet={identity.portrait.webpSrc} type="image/webp" />
                  <img
                    src={identity.portrait.src}
                    alt={identity.portrait.alt}
                    width={800}
                    height={800}
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </picture>
              </div>
            </figure>
          </div>
        </div>

        {/* Compact Editorial Project Navigation Strip */}
        <nav
          data-animate="hero"
          aria-label="Selected Works Index"
          className="mt-10 pt-6 border-t border-[#B9A0DC]/20"
        >
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="text-xs font-semibold tracking-[0.08em] uppercase text-[#B9A0DC]">
              Selected Works Index
            </h2>
            <span className="text-xs font-medium text-[#D8CEEA] tabular-nums">
              {String(projects.length).padStart(2, '0')} Projects
            </span>
          </div>

          <ol className="mt-3.5 grid grid-cols-1 md:grid-cols-3 gap-3.5 lg:gap-5">
            {projects.map((project) => (
              <li key={project.id}>
                <a
                  href={`#project-${project.id}`}
                  className="group flex h-full items-start justify-between gap-3 rounded-sm bg-[#2E1C3B] border border-[#B9A0DC]/20 px-4 py-3.5 hover:border-[#B9A0DC]/60 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B9A0DC]"
                >
                  <div className="min-w-0">
                    <div className="flex items-baseline gap-2.5">
                      <span className="text-xs font-semibold text-[#B9A0DC] tabular-nums shrink-0">
                        {project.number}
                      </span>
                      <span className="text-sm sm:text-[15px] font-semibold text-white group-hover:text-[#B9A0DC] transition-colors">
                        {project.title}
                      </span>
                    </div>
                    <p className="mt-1 pl-6 text-xs leading-relaxed text-[#D8CEEA]">
                      {project.category}
                    </p>
                  </div>
                  <ArrowDownRight
                    className="mt-0.5 h-4 w-4 text-[#B9A0DC] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </Container>
    </section>
  );
}
