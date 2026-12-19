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
    <section className="border-b border-line pb-14 pt-10 md:pb-20 md:pt-16">
      <div className="container-site hero-stagger">
        <p className="eyebrow mb-4">{eyebrow}</p>
        <h1 className="max-w-[20ch] text-forest">{title}</h1>
        {intro && <p className="prose-width mt-6 text-lg text-ink/85">{intro}</p>}
        {children}
      </div>
    </section>
  );
}
