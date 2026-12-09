import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { getCopyrightYear, hasValidUrl } from '../utils/portfolioHelpers';
import { Container } from './Container';

export function Footer() {
  const { identity, contact, footer } = portfolioData;
  const year = getCopyrightYear();
  const hasGithub = hasValidUrl(contact.githubUrl);

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1B0F24] text-[#EDE7F6] border-t border-[#B9A0DC]/15 py-10">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <a
              href="#home"
              className="font-display text-lg font-semibold text-white tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B9A0DC]"
            >
              {identity.wordmark}
            </a>
            <p className="mt-1.5 text-xs sm:text-sm text-[#B9A0DC] max-w-md">
              {footer.closingText}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            {hasGithub ? (
              <a
                href={contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#EDE7F6] hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B9A0DC]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}

            <button
              type="button"
              onClick={handleBackToTop}
              aria-label="Back to top"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-sm border border-[#B9A0DC]/30 px-4 py-2 text-xs font-semibold text-white hover:border-[#B9A0DC] hover:bg-[#24152F] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B9A0DC]"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#B9A0DC]/12 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-[#B9A0DC]/85">
          <p className="tabular-nums">
            © {year} {identity.name}. All rights reserved.
          </p>
          <p>{identity.title}</p>
        </div>
      </Container>
    </footer>
  );
}
