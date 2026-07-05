import Reveal from './Reveal';

export default function SectionHeader({
  command,
  title,
  subtitle
}: {
  command: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <Reveal className="mb-12 md:mb-16">
      <p className="prompt-line mb-3">
        <span className="host">ihoflaz@web:~$</span>{' '}
        <span className="cmd">{command}</span>
      </p>
      <h2 className="gradient-text font-display text-2xl uppercase leading-snug tracking-wide sm:text-3xl">
        {title}
      </h2>
      {subtitle && <p className="mt-3 max-w-2xl text-shell-mid">{subtitle}</p>}
    </Reveal>
  );
}
