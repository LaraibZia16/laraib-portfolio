import { Container } from '../components/Container';
import { SectionHeader } from '../components/SectionHeader';
import { portfolioData } from '../data/portfolio';

export function SkillsSection() {
  const { skillsSection, skills } = portfolioData;
  const isOddCount = skills.length % 2 === 1;

  return (
    <section
      id="skills"
      className="scroll-mt-20 bg-[#F8F6FC] py-20 sm:py-24 lg:py-28 border-t border-[#E3DCF0]"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-4">
            <SectionHeader
              index="03"
              eyebrow="Technical Skills"
              heading={skillsSection.heading}
              subtitle={skillsSection.subtitle}
            />
          </div>

          <div
            className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-12"
            data-animate="reveal"
          >
            {skills.map((category, index) => {
              const isTrailingOdd = isOddCount && index === skills.length - 1;

              return (
                <div
                  key={category.id}
                  className={`border-t-2 border-[#70418E] pt-5 ${
                    isTrailingOdd ? 'sm:col-span-2' : ''
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-xl font-semibold text-[#211C29]">
                      {category.title}
                    </h3>
                    <span className="text-xs font-semibold text-[#70418E] tabular-nums">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <ul
                    className={`mt-4 ${
                      isTrailingOdd
                        ? 'grid grid-cols-1 sm:grid-cols-2 gap-x-10 border-t border-[#E3DCF0]'
                        : 'divide-y divide-[#E3DCF0]'
                    }`}
                  >
                    {category.items.map((item) => (
                      <li
                        key={item}
                        className={`py-2.5 text-[15px] font-medium text-[#3A3247] ${
                          isTrailingOdd ? 'border-b border-[#E3DCF0]' : ''
                        }`}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
