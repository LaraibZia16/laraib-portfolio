import { ArrowUpRight, Mail } from 'lucide-react';
import { Container } from '../components/Container';
import { portfolioData } from '../data/portfolio';
import { getAvailableContactChannels } from '../utils/portfolioHelpers';

export function ContactSection() {
  const { contact } = portfolioData;
  const channels = getAvailableContactChannels(contact);

  return (
    <section
      id="contact"
      className="scroll-mt-20 bg-[#24152F] text-white py-20 sm:py-24 lg:py-28"
    >
      <Container>
        <div
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-end"
          data-animate="reveal"
        >
          <div className="lg:col-span-8">
            <div className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.08em] uppercase text-[#B9A0DC]">
              <span className="tabular-nums">05</span>
              <span aria-hidden="true">·</span>
              <span>Contact</span>
            </div>

            <h2 className="mt-4 font-display text-[2.1rem] sm:text-[2.75rem] lg:text-[3.1rem] font-semibold leading-[1.12] tracking-[-0.02em] text-white text-balance">
              {contact.heading}
            </h2>

            <p className="mt-5 text-[15px] sm:text-[17px] leading-[1.75] text-[#EDE7F6] max-w-[58ch]">
              {contact.invitation}
            </p>
          </div>

          {channels.length > 0 ? (
            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
              {channels.map((channel) => (
                <a
                  key={channel.key}
                  href={channel.href}
                  target={channel.external ? '_blank' : undefined}
                  rel={channel.external ? 'noopener noreferrer' : undefined}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#B9A0DC] px-6 py-3 text-sm font-semibold text-[#24152F] hover:bg-[#CEBBE8] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {channel.key === 'email' ? (
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  ) : null}
                  <span>{channel.label}</span>
                  {channel.external ? (
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  ) : null}
                </a>
              ))}
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
