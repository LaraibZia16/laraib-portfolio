import { Container } from '../components/Container';
import { portfolioData } from '../data/portfolio';

export function EducationSection() {
  const { educationSection, education } = portfolioData;

  return (
    <section
      id="education"
      className="scroll-mt-20 bg-white py-20 sm:py-24 lg:py-28 border-t border-[#E3DCF0]"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-4" data-animate="reveal">
            <div className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.08em] uppercase text-[#70418E]">
              <span className="tabular-nums">04</span>
              <span aria-hidden="true">·</span>
              <span>Education</span>
            </div>
            <h2 className="mt-3 font-display text-[1.85rem] sm:text-[2.2rem] font-semibold leading-[1.15] tracking-[-0.015em] text-[#211C29] text-balance">
              {educationSection.heading}
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-[#564D63]">
              {educationSection.subtitle}
            </p>
          </div>

          <div
            className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6"
            data-animate="reveal"
          >
            {education.map((entry, index) => (
              <article
                key={entry.id}
                className="bg-[#F8F6FC] border border-[#E3DCF0] rounded-sm p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-semibold text-[#70418E] tabular-nums">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-2 font-display text-xl sm:text-[1.35rem] font-semibold leading-snug text-[#211C29]">
                    {entry.institution}
                  </h3>
                </div>

                <ul className="mt-6 pt-5 border-t border-[#E3DCF0] space-y-2">
                  {entry.details.map((detail) => (
                    <li
                      key={detail}
                      className="text-[15px] font-medium text-[#4A4158]"
                    >
                      {detail}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
