interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  heading: string;
  subtitle?: string;
  theme?: 'light' | 'dark';
}

export function SectionHeader({
  index,
  eyebrow,
  heading,
  subtitle,
  theme = 'light',
}: SectionHeaderProps) {
  const isDark = theme === 'dark';

  return (
    <div className="max-w-2xl" data-animate="reveal">
      <div
        className={`flex items-center gap-2.5 text-xs font-semibold tracking-[0.08em] uppercase ${
          isDark ? 'text-[#B9A0DC]' : 'text-[#70418E]'
        }`}
      >
        <span className="tabular-nums">{index}</span>
        <span aria-hidden="true">·</span>
        <span>{eyebrow}</span>
      </div>

      <h2
        className={`mt-3 font-display text-[1.85rem] sm:text-[2.25rem] lg:text-[2.5rem] font-semibold leading-[1.15] tracking-[-0.015em] text-balance ${
          isDark ? 'text-white' : 'text-[#211C29]'
        }`}
      >
        {heading}
      </h2>

      {subtitle ? (
        <p
          className={`mt-4 text-[15px] sm:text-base leading-[1.7] ${
            isDark ? 'text-[#EDE7F6]' : 'text-[#564D63]'
          }`}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
