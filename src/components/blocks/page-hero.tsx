export function PageHero({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="border-b border-line pb-16 pt-12 md:pb-24 md:pt-20">
      <div className="container-site hero-stagger">
        <p className="eyebrow mb-6">{eyebrow}</p>
        <h1 className="max-w-[18ch] text-ink">{title}</h1>
        {intro && <p className="prose-width mt-8 text-lg text-ink-2">{intro}</p>}
        {children}
      </div>
    </section>
  );
}
