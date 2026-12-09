import { Container } from '../components/Container';
import { portfolioData } from '../data/portfolio';

export function AboutSection() {
  const { about } = portfolioData;

  return (
    <section id="about" className="scroll-mt-20 bg-[#F8F6FC] py-14 sm:py-16 lg:py-20">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* Left Sticky Editorial Heading */}
          <div className="lg:col-span-4" data-animate="reveal">
            <div className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.08em] uppercase text-[#70418E]">
              <span className="tabular-nums">01</span>
              <span aria-hidden="true">·</span>
              <span>About</span>
            </div>
            <h2 className="mt-3 font-display text-[1.85rem] sm:text-[2.15rem] font-semibold leading-[1.15] tracking-[-0.015em] text-[#211C29] text-balance">
              {about.heading}
            </h2>
          </div>

          {/* Right Narrative & Factual Ledger */}
          <div className="lg:col-span-8" data-animate="reveal">
            <p className="text-lg sm:text-[1.15rem] font-medium leading-[1.6] text-[#211C29]">
              {about.lead}
            </p>

            <div className="mt-4 space-y-3.5 text-[15px] sm:text-base leading-[1.7] text-[#4A4158]">
              {about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <dl className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-5 border-t border-[#E3DCF0] pt-6">
              {about.highlights.map((item) => (
                <div key={item.label} className="border-b border-[#E3DCF0] pb-4">
                  <dt className="text-xs font-semibold tracking-[0.06em] uppercase text-[#70418E]">
                    {item.label}
                  </dt>
                  <dd className="mt-1.5 text-[15px] font-medium text-[#211C29]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </section>
  );
}
