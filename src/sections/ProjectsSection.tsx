import { ArrowUpRight } from 'lucide-react';
import { Container } from '../components/Container';
import { SectionHeader } from '../components/SectionHeader';
import { portfolioData, type ProjectItem } from '../data/portfolio';
import {
  getAvailableProjectLinks,
  resolveProjectScreenshot,
} from '../utils/portfolioHelpers';

interface ProjectLinksGroupProps {
  project: ProjectItem;
  theme?: 'light' | 'dark';
}

function ProjectLinksGroup({ project, theme = 'light' }: ProjectLinksGroupProps) {
  const links = getAvailableProjectLinks(project.links);
  const isDark = theme === 'dark';

  if (links.length === 0) {
    return (
      <p
        className={`mt-5 pt-4 border-t text-xs font-medium ${
          isDark
            ? 'border-[#B9A0DC]/15 text-[#B9A0DC]'
            : 'border-[#E3DCF0] text-[#564D63]'
        }`}
      >
        Live preview and repository links will be added once published.
      </p>
    );
  }

  return (
    <div className="mt-5 flex flex-wrap items-center gap-2.5">
      {links.map((link) => {
        const primaryClass = isDark
          ? 'bg-[#B9A0DC] text-[#24152F] hover:bg-[#CEBBE8]'
          : 'bg-[#24152F] text-white hover:bg-[#70418E]';

        const secondaryClass = isDark
          ? 'border border-[#B9A0DC]/40 text-white hover:border-[#B9A0DC] hover:text-[#B9A0DC]'
          : 'border border-[#D5CAE8] bg-white text-[#211C29] hover:border-[#70418E] hover:text-[#70418E]';

        return (
          <a
            key={link.key}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-sm px-4 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#70418E] ${
              link.isPrimary ? primaryClass : secondaryClass
            }`}
          >
            <span>{link.label}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        );
      })}
    </div>
  );
}

function ProjectTechnologies({
  technologies,
  theme = 'light',
}: {
  technologies: string[];
  theme?: 'light' | 'dark';
}) {
  if (technologies.length === 0) return null;
  const isDark = theme === 'dark';

  return (
    <div className="mt-5">
      <p
        className={`text-xs font-semibold tracking-[0.06em] uppercase ${
          isDark ? 'text-[#B9A0DC]' : 'text-[#70418E]'
        }`}
      >
        Technologies
      </p>
      <p
        className={`mt-1.5 text-sm leading-relaxed ${
          isDark ? 'text-[#EDE7F6]' : 'text-[#4A4158]'
        }`}
      >
        {technologies.join(' · ')}
      </p>
    </div>
  );
}

function ProjectScreenshotFrame({
  project,
  theme = 'light',
}: {
  project: ProjectItem;
  theme?: 'light' | 'dark';
}) {
  const screenshot = resolveProjectScreenshot(project.screenshot, project.title);
  if (!screenshot) return null;

  const isDark = theme === 'dark';

  return (
    <div
      className={`mt-6 overflow-hidden rounded-sm border ${
        isDark ? 'border-[#B9A0DC]/20 bg-[#2E1C3B]' : 'border-[#E3DCF0] bg-white'
      }`}
    >
      <img
        src={screenshot.url}
        alt={screenshot.alt}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        className="w-full h-auto object-cover"
      />
    </div>
  );
}

function FlagshipProject({ project }: { project: ProjectItem }) {
  return (
    <article
      id={`project-${project.id}`}
      data-animate="reveal"
      className="scroll-mt-24 bg-[#F8F6FC] border border-[#E3DCF0] rounded-sm p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-4 pb-4 border-b border-[#E3DCF0]">
        <div className="flex flex-wrap items-baseline gap-3 sm:gap-4">
          <span className="font-display text-2xl sm:text-[1.75rem] font-semibold text-[#70418E] tabular-nums">
            {project.number}
          </span>
          <span className="text-xs sm:text-sm font-semibold tracking-[0.04em] uppercase text-[#564D63]">
            {project.category}
          </span>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
        <div className="lg:col-span-6">
          <h3 className="font-display text-[1.65rem] sm:text-[1.95rem] font-semibold leading-[1.15] text-[#211C29]">
            {project.title}
          </h3>
          <p className="mt-3 text-[15px] sm:text-base leading-[1.68] text-[#4A4158]">
            {project.description}
          </p>

          <ProjectTechnologies technologies={project.technologies} theme="light" />
          <ProjectLinksGroup project={project} theme="light" />
          <ProjectScreenshotFrame project={project} theme="light" />
        </div>

        <div className="lg:col-span-6 bg-white border border-[#E3DCF0] rounded-sm p-5 sm:p-6">
          <h4 className="text-xs font-semibold tracking-[0.06em] uppercase text-[#70418E]">
            Key Features
          </h4>
          <ul className="mt-3 divide-y divide-[#E3DCF0]">
            {project.features.map((feature, index) => (
              <li
                key={feature}
                className="flex items-baseline gap-3.5 py-2.5 first:pt-0 last:pb-0 text-sm sm:text-[15px] text-[#211C29]"
              >
                <span className="text-xs font-medium text-[#70418E] tabular-nums shrink-0">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

function AsymmetricProject({ project }: { project: ProjectItem }) {
  return (
    <article
      id={`project-${project.id}`}
      data-animate="reveal"
      className="scroll-mt-24 py-8 sm:py-9 border-t border-b border-[#E3DCF0]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
        {/* Left Identity & Links Column */}
        <div className="lg:col-span-5">
          <div className="flex flex-wrap items-baseline gap-3">
            <span className="font-display text-2xl sm:text-[1.75rem] font-semibold text-[#70418E] tabular-nums">
              {project.number}
            </span>
            <span className="text-xs font-semibold tracking-[0.05em] uppercase text-[#564D63]">
              {project.category}
            </span>
          </div>

          <h3 className="mt-3 font-display text-[1.65rem] sm:text-[1.95rem] font-semibold leading-[1.15] text-[#211C29]">
            {project.title}
          </h3>

          <p className="mt-3 text-[15px] sm:text-base leading-[1.68] text-[#4A4158]">
            {project.description}
          </p>

          <ProjectLinksGroup project={project} theme="light" />
          <ProjectScreenshotFrame project={project} theme="light" />
        </div>

        {/* Right Architectural Feature & Stack Matrix */}
        <div className="lg:col-span-7 lg:pl-8 lg:border-l lg:border-[#E3DCF0]">
          <h4 className="text-xs font-semibold tracking-[0.06em] uppercase text-[#70418E]">
            Key Features
          </h4>
          <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-7 gap-y-2.5">
            {project.features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2 text-sm sm:text-[15px] leading-snug text-[#211C29] border-b border-[#E3DCF0]/75 pb-2"
              >
                <span aria-hidden="true" className="text-[#70418E] font-semibold">
                  —
                </span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <ProjectTechnologies technologies={project.technologies} theme="light" />
        </div>
      </div>
    </article>
  );
}

function MonographProject({ project }: { project: ProjectItem }) {
  return (
    <article
      id={`project-${project.id}`}
      data-animate="reveal"
      className="scroll-mt-24 bg-[#24152F] text-white rounded-sm p-6 sm:p-8 border border-[#24152F]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
        <div className="lg:col-span-5">
          <div className="flex flex-wrap items-baseline gap-3">
            <span className="font-display text-2xl sm:text-[1.75rem] font-semibold text-[#B9A0DC] tabular-nums">
              {project.number}
            </span>
            <span className="text-xs font-semibold tracking-[0.05em] uppercase text-[#D8CEEA]">
              {project.category}
            </span>
          </div>

          <h3 className="mt-3 font-display text-[1.65rem] sm:text-[1.95rem] font-semibold leading-[1.15] text-white">
            {project.title}
          </h3>

          <p className="mt-3 text-[15px] sm:text-base leading-[1.68] text-[#EDE7F6]">
            {project.description}
          </p>

          <ProjectTechnologies technologies={project.technologies} theme="dark" />
          <ProjectLinksGroup project={project} theme="dark" />
          <ProjectScreenshotFrame project={project} theme="dark" />
        </div>

        <div className="lg:col-span-7 bg-[#2E1C3B] border border-[#B9A0DC]/20 rounded-sm p-5 sm:p-6">
          <h4 className="text-xs font-semibold tracking-[0.06em] uppercase text-[#B9A0DC]">
            Key Features
          </h4>
          <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
            {project.features.map((feature, index) => (
              <li
                key={feature}
                className="border-b border-[#B9A0DC]/15 pb-2.5 text-sm sm:text-[15px] leading-snug text-white"
              >
                <span className="block text-[11px] font-semibold text-[#B9A0DC] tabular-nums mb-0.5">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const { projectsSection, projects } = portfolioData;

  return (
    <section
      id="projects"
      className="scroll-mt-20 bg-white py-14 sm:py-16 lg:py-20 border-t border-[#E3DCF0]"
    >
      <Container>
        <SectionHeader
          index="02"
          eyebrow="Featured Projects"
          heading={projectsSection.heading}
          subtitle={projectsSection.subtitle}
        />

        <div className="mt-8 sm:mt-10 space-y-8 sm:space-y-10">
          {projects.map((project) => {
            if (project.layoutVariant === 'flagship') {
              return <FlagshipProject key={project.id} project={project} />;
            }
            if (project.layoutVariant === 'asymmetric') {
              return <AsymmetricProject key={project.id} project={project} />;
            }
            return <MonographProject key={project.id} project={project} />;
          })}
        </div>
      </Container>
    </section>
  );
}
