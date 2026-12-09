import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { hasValidUrl } from '../utils/portfolioHelpers';
import { Container } from './Container';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { identity, navigation, contact } = portfolioData;
  const hasGithub = hasValidUrl(contact.githubUrl);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#24152F] text-white border-b border-[#B9A0DC]/20">
      <Container>
        <div className="flex h-16 items-center justify-between gap-8">
          {/* Zone 1: Personal Wordmark */}
          <a
            href="#home"
            className="font-display text-xl font-semibold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B9A0DC]"
          >
            {identity.wordmark}
          </a>

          {/* Zone 2: Desktop Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-4 lg:gap-7"
          >
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="editorial-link text-[13px] lg:text-sm font-medium text-[#EDE7F6] hover:text-white transition-colors whitespace-nowrap shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B9A0DC]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: GitHub Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            {hasGithub ? (
              <a
                href={contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:inline-flex items-center gap-1.5 rounded-sm bg-[#70418E] px-4 py-2 text-xs lg:text-sm font-semibold text-white hover:bg-[#824CA6] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B9A0DC]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-menu"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#B9A0DC]/30 text-white hover:bg-[#2E1C3B] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B9A0DC]"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </Container>

      {/* Accessible Solid Mobile Drawer */}
      {mobileMenuOpen ? (
        <nav
          id="mobile-navigation-menu"
          aria-label="Mobile navigation"
          className="md:hidden bg-[#24152F] border-t border-[#B9A0DC]/20"
        >
          <Container className="py-4">
            <ul className="flex flex-col divide-y divide-[#B9A0DC]/15">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={handleLinkClick}
                    className="flex min-h-[44px] items-center justify-between text-base font-medium text-[#EDE7F6] hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B9A0DC]"
                  >
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
              {hasGithub ? (
                <li className="pt-4">
                  <a
                    href={contact.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleLinkClick}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-sm bg-[#70418E] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#824CA6] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B9A0DC]"
                  >
                    <span>View GitHub</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </li>
              ) : null}
            </ul>
          </Container>
        </nav>
      ) : null}
    </header>
  );
}
